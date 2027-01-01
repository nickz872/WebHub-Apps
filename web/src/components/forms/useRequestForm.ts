"use client";

// Sends one of the three forms to /api/requests and keeps track of how it went.
//
// A success screen appears ONLY when the server confirms the database saved
// the form and sends back a reference number. If anything goes wrong, the
// visitor's answers stay in the form so they can try again.
//
// On branch previews and local work the database may not be connected. There,
// and only there, the form shows a clearly labelled sample confirmation so the
// screens can be checked. The live site never does this.

import { useRef, useState } from "react";
import { checkFields, cleanFields, type FieldErrors, type RequestError, type RequestKind } from "@/lib/requests/rules";

// Only branch previews and local work may show a sample. A live site that lost
// its database settings shows the "nothing was sent" message instead.
const sampleAllowed = process.env.NEXT_PUBLIC_VERCEL_ENV === "preview" || process.env.NODE_ENV === "development";

export type Sent = { reference: string; duplicate: boolean; sample: boolean; email: string };

export function useRequestForm(kind: RequestKind) {
  const openedAt = useRef(Date.now());
  const [errors, setErrors] = useState<FieldErrors>({});
  const [sending, setSending] = useState(false);
  const [problem, setProblem] = useState<RequestError | null>(null);
  const [sent, setSent] = useState<Sent | null>(null);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const raw: Record<string, unknown> = { kind };
    data.forEach((value, key) => (raw[key] = typeof value === "string" ? value : ""));
    raw.newsOptIn = data.get("newsOptIn") === "on";

    const fields = cleanFields(raw)!;
    const found = checkFields(fields);
    setErrors(found);
    setProblem(null);
    if (Object.keys(found).length) {
      focusFirst(form, found);
      return;
    }

    setSending(true);
    try {
      const response = await fetch("/api/requests/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, company: data.get("company") ?? "", openedAt: openedAt.current }),
        signal: AbortSignal.timeout(20_000),
      });
      const result = await response.json().catch(() => ({ ok: false, error: "failed" }));
      if (result.ok && typeof result.reference === "string") {
        setSent({ reference: result.reference, duplicate: !!result.duplicate, sample: false, email: fields.email });
      } else if (result.error === "not_connected" && sampleAllowed) {
        setSent({ reference: "WH-SAMPLE", duplicate: false, sample: true, email: fields.email });
      } else {
        if (result.error === "invalid" && result.fields) {
          setErrors(result.fields);
          focusFirst(form, result.fields);
        }
        setProblem(result.error ?? "failed");
      }
    } catch {
      setProblem("failed");
    } finally {
      setSending(false);
    }
  }

  function reset() {
    openedAt.current = Date.now();
    setSent(null);
    setErrors({});
    setProblem(null);
  }

  return { submit, reset, errors, sending, problem, sent };
}

// Move keyboard focus to the first field that needs attention.
function focusFirst(form: HTMLFormElement, found: FieldErrors) {
  const first = Object.keys(found)[0];
  if (first) form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
}
