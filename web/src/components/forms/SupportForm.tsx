"use client";

// "Get help": a support ticket about one of the apps, an account or anything else.

import { supportTopics } from "@/lib/requests/rules";
import { BotTrap, Confirmation, Field, ProblemNotice, SendButton } from "./FormParts";
import { useRequestForm } from "./useRequestForm";

type Props = { apps: { slug: string; name: string }[]; initialApp?: string };

export function SupportForm({ apps, initialApp }: Props) {
  const { submit, reset, errors, sending, problem, sent } = useRequestForm("support");

  if (sent) {
    return (
      <Confirmation
        sent={sent}
        title="We have your message."
        duplicateTitle="We already have this message."
        next={
          <p>
            Next step: Nicolas reads every message and replies by email to {sent.email}. If you write again about it,
            include your reference number.
          </p>
        }
        onAgain={reset}
        againLabel="Send another message"
      />
    );
  }

  const known = apps.some((a) => a.slug === initialApp) ? initialApp : undefined;

  return (
    <form noValidate onSubmit={submit} data-keep-clear className="surface relative rounded-[28px] p-6 sm:p-10">
      <ProblemNotice problem={problem} errors={errors} />
      <BotTrap />
      <div className="grid gap-7">
        <div className="grid gap-7 sm:grid-cols-2">
          <Field name="subject" label="What do you need help with?" error={errors.subject}
            options={supportTopics.map((t) => ({ value: t, label: t }))} />
          <Field name="appSlug" label="Which app?" error={errors.appSlug} optional defaultValue={known}
            options={apps.map((a) => ({ value: a.slug, label: a.name }))} />
        </div>
        <Field name="message" label="Tell us what happened" error={errors.message} multiline
          hint="What you were trying to do, and what you saw. Please don't include passwords or card numbers." />
        <div className="grid gap-7 sm:grid-cols-2">
          <Field name="name" label="Your name" error={errors.name} autoComplete="name" />
          <Field name="email" label="Email" type="email" error={errors.email} autoComplete="email"
            hint="We'll reply here." />
        </div>
      </div>
      <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
        <SendButton sending={sending}>Send message</SendButton>
        <p className="text-sm text-[#8b8ea8]">No account needed.</p>
      </div>
    </form>
  );
}
