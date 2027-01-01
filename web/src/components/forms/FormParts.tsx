// The pieces every form on the site shares: labelled fields, the hidden bot
// trap, the "something went wrong" notice and the confirmation screen.

import { buttonClass } from "@/components/ui/Button";
import { site } from "@/lib/site";
import type { FieldErrors, RequestError } from "@/lib/requests/rules";
import type { Sent } from "./useRequestForm";

type FieldProps = {
  name: string;
  label: string;
  error?: string;
  hint?: string;
  type?: string;
  multiline?: boolean;
  autoComplete?: string;
  defaultValue?: string;
  optional?: boolean;
  options?: { value: string; label: string }[]; // makes it a menu
};

/** One labelled field with an optional hint and error message. */
export function Field({ name, label, error, hint, type = "text", multiline, autoComplete, defaultValue, optional, options }: FieldProps) {
  const describedBy = [hint && `${name}-hint`, error && `${name}-error`].filter(Boolean).join(" ") || undefined;
  const shared = {
    id: name,
    name,
    defaultValue,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy,
    className: `field ${error ? "border-highlight/70" : ""}`,
  };

  return (
    <div>
      <label htmlFor={name} className="block text-[15px] font-semibold text-ink">
        {label}
        {optional && <span className="ml-2 text-sm font-normal text-[#8b8ea8]">Optional</span>}
      </label>
      {hint && (
        <p id={`${name}-hint`} className="mt-1 text-sm text-[#8b8ea8]">
          {hint}
        </p>
      )}
      <div className="mt-2.5">
        {options ? (
          <select {...shared}>
            <option value="">Choose one</option>
            {options.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        ) : multiline ? (
          <textarea rows={4} {...shared} />
        ) : (
          <input type={type} autoComplete={autoComplete} {...shared} />
        )}
      </div>
      {error && (
        <p id={`${name}-error`} className="mt-2 text-sm font-semibold text-[#f9b8fc]">
          {error}
        </p>
      )}
    </div>
  );
}

/** A field people never see. Bots fill it in, and the server then refuses the form. */
export function BotTrap() {
  return (
    <div aria-hidden="true" className="absolute left-[-10000px] top-auto h-px w-px overflow-hidden">
      <label>
        Company (leave this empty)
        <input type="text" name="company" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

/** The separate, unticked box for news. Saying yes here is never part of the request. */
export function NewsBox() {
  return (
    <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-line-soft p-4 text-[15px] leading-relaxed text-mist">
      <input type="checkbox" name="newsOptIn" className="mt-1 h-5 w-5 shrink-0 accent-[#4ee9ff]" />
      <span>
        Also send me occasional news about WebHub Apps.{" "}
        <span className="text-[#8b8ea8]">Optional, and separate from this request.</span>
      </span>
    </label>
  );
}

const problems: Record<RequestError, string> = {
  invalid: "Nothing was sent yet. Please check the highlighted fields.",
  too_fast: "Nothing was sent yet. That was very quick, so please check your answers and press send again.",
  too_many: "Nothing was sent. You've sent several forms in a short time, so please try again in a few minutes.",
  not_connected: "Nothing was sent. This form isn't connected yet.",
  failed: "Nothing was sent. We couldn't reach our system just now.",
};

/** Says what went wrong and what to do. The visitor's answers stay in the form. */
export function ProblemNotice({ problem, errors }: { problem: RequestError | null; errors: FieldErrors }) {
  const errorCount = Object.keys(errors).length;
  if (!problem && errorCount === 0) return null;
  const message =
    problem && problem !== "invalid"
      ? problems[problem]
      : errorCount === 1
        ? "One field needs attention."
        : `${errorCount} fields need attention.`;
  const offerEmail = problem === "not_connected" || problem === "failed";
  return (
    <div role="alert" className="mb-8 rounded-2xl border border-highlight/40 bg-highlight/10 p-4 text-[15px] text-[#fbd0fd]">
      {message}
      {offerEmail && (
        <>
          {" "}
          Your answers are still here, so you can try again, or write to{" "}
          <a href={`mailto:${site.contactEmail}`} className="font-semibold underline underline-offset-4">
            {site.contactEmail}
          </a>
          .
        </>
      )}
    </div>
  );
}

/** The send button, which says when it's busy. */
export function SendButton({ sending, children }: { sending: boolean; children: React.ReactNode }) {
  return (
    <button type="submit" disabled={sending} aria-disabled={sending} className={`${buttonClass("primary")} disabled:opacity-70`}>
      {sending ? "Sending…" : children}
    </button>
  );
}

type ConfirmationProps = {
  sent: Sent;
  title: string;
  duplicateTitle?: string;
  next: React.ReactNode;
  onAgain: () => void;
  againLabel?: string;
};

/** Shown only after the server confirms the save (or, on previews, a labelled sample). */
export function Confirmation({ sent, title, duplicateTitle, next, onAgain, againLabel = "Send another" }: ConfirmationProps) {
  return (
    <div role="status" className="surface rounded-[28px] p-8 text-left sm:p-10">
      <p className="eyebrow">{sent.sample ? "Preview sample: nothing was saved" : "Received"}</p>
      <h2 className="heading mt-5">{sent.duplicate && duplicateTitle ? duplicateTitle : title}</h2>
      <p className="lead mt-4">
        Your reference number is <strong className="font-bold text-ink">{sent.reference}</strong>.
      </p>
      <div className="mt-4 max-w-[34em] space-y-3 leading-relaxed text-mist">{next}</div>
      {sent.sample && (
        <p className="mt-4 max-w-[34em] text-sm text-[#8b8ea8]">
          This preview isn&apos;t connected to the database yet, so this is what a visitor will see once it is.
        </p>
      )}
      <button type="button" onClick={onAgain} className={`${buttonClass("glass")} mt-8`}>
        {againLabel}
      </button>
    </div>
  );
}
