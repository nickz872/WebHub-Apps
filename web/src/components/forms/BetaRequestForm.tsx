"use client";

// "Request beta access": a business owner asks for a beta place.
//
// Every request starts as pending. Nicolas reviews each one and replies by
// email, so the confirmation says plainly that sending it doesn't reserve a
// place yet. Asking twice while a request is pending gives back the same
// reference number.

import { BotTrap, Confirmation, Field, NewsBox, ProblemNotice, SendButton } from "./FormParts";
import { useRequestForm } from "./useRequestForm";

type Props = { appSlug: string; appName: string; offerTerms?: string | null };

export function BetaRequestForm({ appSlug, appName, offerTerms }: Props) {
  const { submit, reset, errors, sending, problem, sent } = useRequestForm("beta");

  if (sent) {
    return (
      <Confirmation
        sent={sent}
        title={`Your ${appName} beta request is pending.`}
        duplicateTitle={`You've already asked, and your request is still pending.`}
        next={
          <>
            <p>
              Nicolas reviews every request himself and replies by email to {sent.email}. Sending a request doesn&apos;t
              reserve a place yet: it&apos;s confirmed only when he approves it.
            </p>
            {offerTerms && <p>{offerTerms}</p>}
          </>
        }
        onAgain={reset}
        againLabel="Send a request for another business"
      />
    );
  }

  return (
    <form noValidate onSubmit={submit} data-keep-clear className="surface relative rounded-[28px] p-6 text-left sm:p-10">
      <ProblemNotice problem={problem} errors={errors} />
      <BotTrap />
      <input type="hidden" name="appSlug" value={appSlug} />
      <div className="grid gap-7">
        <div className="grid gap-7 sm:grid-cols-2">
          <Field name="businessName" label="Business name" error={errors.businessName} autoComplete="organization" />
          <Field name="website" label="Website" error={errors.website} autoComplete="url" optional
            hint="Like yourbusiness.com" />
        </div>
        <Field name="message" label="What does your business do?" error={errors.message} multiline
          hint="A sentence or two. Please leave out passwords and anything private." />
        <div className="grid gap-7 sm:grid-cols-2">
          <Field name="name" label="Your name" error={errors.name} autoComplete="name" />
          <Field name="email" label="Email" type="email" error={errors.email} autoComplete="email"
            hint="We'll reply here." />
        </div>
        <NewsBox />
      </div>
      <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
        <SendButton sending={sending}>Request beta access</SendButton>
        <p className="text-sm text-[#8b8ea8]">No account needed. Nicolas reviews every request.</p>
      </div>
    </form>
  );
}
