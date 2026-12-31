"use client";

// The "Start a project" enquiry form, built for the Milestone 2 look.
//
// IMPORTANT: this preview sends nothing. Pressing "Send enquiry" checks the
// fields and shows what the confirmation will look like. Milestone 7 saves
// enquiries in Supabase and gives each one a real reference number.
//
// Marketing consent is its own unticked box, separate from the enquiry.

import { useState } from "react";
import { buttonClass } from "@/components/ui/Button";

type Errors = Partial<Record<"problem" | "audience" | "name" | "email", string>>;

export function EnquiryForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (key: string) => String(data.get(key) ?? "").trim();

    // Friendly checks, each with a message that says how to fix it
    const found: Errors = {};
    if (!value("problem")) found.problem = "Tell us a little about the problem you want to solve.";
    if (!value("audience")) found.audience = "Tell us who would use the app.";
    if (!value("name")) found.name = "Add your name so we know who to reply to.";
    if (!/^\S+@\S+\.\S+$/.test(value("email"))) found.email = "Add an email address like name@example.com.";

    setErrors(found);
    if (Object.keys(found).length === 0) {
      setSent(true);
    } else {
      // Move keyboard focus to the first field that needs attention
      const first = Object.keys(found)[0];
      event.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    }
  }

  if (sent) {
    return (
      <div role="status" className="surface rounded-[28px] p-8 sm:p-10">
        <p className="eyebrow">Preview only: nothing was sent</p>
        <h2 className="heading mt-5">Thank you. We have your enquiry.</h2>
        <p className="lead mt-4">
          Your reference number is <strong className="font-bold text-ink">WH-DEMO-0001</strong>.
        </p>
        <p className="mt-4 max-w-[34em] leading-relaxed text-mist">
          Next step: Nicolas reads every enquiry and replies by email. In the finished site this screen shows your real
          reference number.
        </p>
        <button type="button" onClick={() => setSent(false)} className={`${buttonClass("glass")} mt-8`}>
          Try the form again
        </button>
      </div>
    );
  }

  const errorCount = Object.keys(errors).length;

  return (
    // data-keep-clear tells the chat button to move out of the way of this form
    <form noValidate onSubmit={submit} data-keep-clear className="surface rounded-[28px] p-6 sm:p-10">
      {errorCount > 0 && (
        <div role="alert" className="mb-8 rounded-2xl border border-highlight/40 bg-highlight/10 p-4 text-[15px] text-[#fbd0fd]">
          {errorCount === 1 ? "One field needs attention." : `${errorCount} fields need attention.`}
        </div>
      )}

      <div className="grid gap-7">
        <Field name="problem" label="What problem do you want to solve?" error={errors.problem} multiline
          hint="A few sentences is plenty." />
        <Field name="audience" label="Who would use the app?" error={errors.audience} multiline
          hint="For example: my customers, my staff, people in my neighbourhood." />
        <div className="grid gap-7 sm:grid-cols-2">
          <Field name="name" label="Your name" error={errors.name} autoComplete="name" />
          <Field name="email" label="Email" type="email" error={errors.email} autoComplete="email" />
        </div>

        {/* Kept apart from the enquiry, and unticked unless the visitor ticks it */}
        <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-line-soft p-4 text-[15px] leading-relaxed text-mist">
          <input type="checkbox" name="news" className="mt-1 h-5 w-5 shrink-0 accent-[#4ee9ff]" />
          <span>
            Also send me occasional news about WebHub Apps.{" "}
            <span className="text-[#8b8ea8]">Optional, and separate from this enquiry.</span>
          </span>
        </label>
      </div>

      <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
        <button type="submit" className={buttonClass("primary")}>
          Send enquiry
        </button>
        <p className="text-sm text-[#8b8ea8]">Preview: this form doesn&apos;t send anything yet.</p>
      </div>
    </form>
  );
}

type FieldProps = {
  name: string;
  label: string;
  error?: string;
  hint?: string;
  type?: string;
  multiline?: boolean;
  autoComplete?: string;
};

// One labelled field with an optional hint and error message.
function Field({ name, label, error, hint, type = "text", multiline, autoComplete }: FieldProps) {
  const describedBy = [hint && `${name}-hint`, error && `${name}-error`].filter(Boolean).join(" ") || undefined;
  const shared = {
    id: name,
    name,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy,
    className: `field ${error ? "border-highlight/70" : ""}`,
  };

  return (
    <div>
      <label htmlFor={name} className="block text-[15px] font-semibold text-ink">
        {label}
      </label>
      {hint && (
        <p id={`${name}-hint`} className="mt-1 text-sm text-[#8b8ea8]">
          {hint}
        </p>
      )}
      <div className="mt-2.5">
        {multiline ? <textarea rows={4} {...shared} /> : <input type={type} autoComplete={autoComplete} {...shared} />}
      </div>
      {error && (
        <p id={`${name}-error`} className="mt-2 text-sm font-semibold text-[#f9b8fc]">
          {error}
        </p>
      )}
    </div>
  );
}
