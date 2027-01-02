"use client";

// The "Start a project" enquiry form (Milestone 7: it really sends now).
//
// It asks what problem the client wants to solve, who would use the app and
// how to reach them. After a confirmed save it shows the reference number and
// the next step. News is its own unticked box, separate from the enquiry.

import { BotTrap, Confirmation, Field, NewsBox, ProblemNotice, SendButton } from "@/components/forms/FormParts";
import { useRequestForm } from "@/components/forms/useRequestForm";

export function EnquiryForm() {
  const { submit, reset, errors, sending, problem, sent } = useRequestForm("project");

  if (sent) {
    return (
      <Confirmation
        sent={sent}
        title="Thank you. We have your enquiry."
        duplicateTitle="We already have this enquiry."
        next={
          <p>
            Next step: Nicolas reads every enquiry himself and replies by email to {sent.email}. Keep your reference
            number handy if you write to us about it.
          </p>
        }
        onAgain={reset}
      />
    );
  }

  return (
    // data-keep-clear tells the chat button to move out of the way of this form
    <form noValidate onSubmit={submit} data-keep-clear className="surface relative rounded-[28px] p-6 sm:p-10">
      <ProblemNotice problem={problem} errors={errors} />
      <BotTrap />
      <div className="grid gap-7">
        <Field name="message" label="What problem do you want to solve?" error={errors.message} multiline
          hint="A few sentences is plenty." />
        <Field name="audience" label="Who would use the app?" error={errors.audience} multiline
          hint="For example: my customers, my staff, people in my neighbourhood." />
        <div className="grid gap-7 sm:grid-cols-2">
          <Field name="name" label="Your name" error={errors.name} autoComplete="name" />
          <Field name="email" label="Email" type="email" error={errors.email} autoComplete="email"
            hint="We'll reply here." />
        </div>
        <NewsBox />
      </div>
      <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
        <SendButton sending={sending}>Send enquiry</SendButton>
        <p className="text-sm text-[#8b8ea8]">No account needed.</p>
      </div>
    </form>
  );
}
