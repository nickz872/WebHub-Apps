"use client";

// An optional, private session with NickBot inside a Lounge room.
//
// How it works, step by step:
//  1. Nothing happens until the visitor presses "Invite NickBot". No AI talks on arrival.
//  2. Before the first invitation, the panel explains that NickBot is an AI and where
//     their words go, and lets them choose what NickBot may do.
//  3. While NickBot is in the room, everyone can see it's an AI.
//     Quiet mode pauses NickBot: the visitor's lines stay in the room and NickBot
//     waits until they press "Ask NickBot".
//  4. "Dismiss NickBot" ends the session and clears the conversation.
//     Leaving the room does the same. Nothing is saved anywhere.

import { useRef, useState } from "react";
import {
  askNickBot,
  invitations,
  problemText,
  type Invitation,
  type Line,
  type Room,
} from "@/lib/lounge/companion";

type Props = {
  room: Room;
  /** The words on the invite button, for example "Invite NickBot to invent constellations". */
  inviteLabel?: string;
  /** The Atelier passes this so the visitor can show NickBot their drawing. */
  getDrawing?: () => string | null;
};

type Step = "closed" | "consent" | "active";

export function CompanionPanel({ room, inviteLabel = "Invite NickBot", getDrawing }: Props) {
  const [step, setStep] = useState<Step>("closed");
  const [invitation, setInvitation] = useState<Invitation>("game");
  const [lines, setLines] = useState<Line[]>([]);
  const [draft, setDraft] = useState("");
  const [quiet, setQuiet] = useState(false);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState("");
  const [farewell, setFarewell] = useState(false);
  // Counts sessions, so a late reply from a dismissed session is thrown away.
  const session = useRef(0);

  // Send the conversation so far and add NickBot's answer.
  async function ask(history: Line[], drawing?: string) {
    const thisSession = session.current;
    setBusy(true);
    setProblem("");
    const answer = await askNickBot({ room, invitation, history, image: drawing });
    if (thisSession !== session.current) return; // NickBot was dismissed meanwhile
    setBusy(false);
    if (answer.text) setLines([...history, { from: "nickbot", text: answer.text }]);
    else setProblem(problemText(answer.error ?? "failed"));
  }

  function invite() {
    setStep("active");
    setLines([]);
    setFarewell(false);
    // NickBot says a short hello, unless the visitor asked it to simply wait.
    if (invitation !== "wait") ask([]);
  }

  function say(event: React.FormEvent) {
    event.preventDefault();
    const text = draft.trim();
    if (!text || busy) return;
    const next: Line[] = [...lines, { from: "you", text }];
    setLines(next);
    setDraft("");
    if (!quiet) ask(next);
  }

  function showDrawing() {
    const drawing = getDrawing?.();
    if (!drawing || busy) return;
    const next: Line[] = [...lines, { from: "you", text: "Here's my drawing. What do you see?" }];
    setLines(next);
    ask(next, drawing);
  }

  function dismiss() {
    session.current++;
    setBusy(false);
    setStep("closed");
    setLines([]);
    setDraft("");
    setQuiet(false);
    setProblem("");
    setFarewell(true);
  }

  if (step === "closed") {
    return (
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => setStep("consent")}
          className="glass rounded-full px-5 py-3 text-[14px] font-semibold transition hover:-translate-y-0.5 hover:border-[#aaaaff]"
        >
          {inviteLabel}
        </button>
        <p role="status" className="text-[13px] text-mist">
          {farewell ? "NickBot has left. The conversation was cleared." : "Optional. NickBot only joins if you ask."}
        </p>
      </div>
    );
  }

  if (step === "consent") {
    return (
      <section aria-labelledby={`${room}-invite`} className="surface rounded-[24px] p-6 sm:p-7">
        <h2 id={`${room}-invite`} className="text-lg font-bold tracking-[-0.02em]">
          Invite NickBot?
        </h2>
        <p className="mt-3 max-w-[38em] text-[15px] leading-relaxed text-mist">
          NickBot is an AI, and it&apos;s always shown as one. It takes part only while you&apos;re here and leaves when
          you dismiss it or leave the room.
        </p>
        <p className="mt-3 max-w-[38em] text-[15px] leading-relaxed text-mist">
          What you write here{getDrawing ? ", and your drawing if you show it," : ""} is sent to Anthropic, the company
          whose AI writes NickBot&apos;s replies, and handled under Anthropic&apos;s own privacy rules. WebHub Apps
          doesn&apos;t save Lounge conversations. Please don&apos;t share private details.
        </p>

        <fieldset className="mt-5">
          <legend className="text-[13px] font-semibold text-haze">What may NickBot do?</legend>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {invitations.map((option) => (
              <label
                key={option.id}
                className={`cursor-pointer rounded-2xl border p-3.5 transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-action ${
                  invitation === option.id ? "border-action bg-night-2" : "border-line-soft hover:border-line"
                }`}
              >
                <input
                  type="radio"
                  name={`${room}-invitation`}
                  value={option.id}
                  checked={invitation === option.id}
                  onChange={() => setInvitation(option.id)}
                  className="sr-only"
                />
                <span className="block text-[14px] font-semibold">{option.label}</span>
                <span className="mt-1 block text-[13px] text-mist">{option.hint}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={invite}
            className="rounded-full bg-[linear-gradient(110deg,#4ee9ff,#629aff)] px-6 py-3 text-[14px] font-semibold text-midnight transition hover:-translate-y-0.5 hover:brightness-110"
          >
            Invite NickBot
          </button>
          <button
            type="button"
            onClick={() => setStep("closed")}
            className="rounded-full px-4 py-3 text-[14px] font-semibold text-mist transition hover:text-ink"
          >
            Not now
          </button>
        </div>
      </section>
    );
  }

  return (
    <section aria-label="Conversation with NickBot" className="surface rounded-[24px] p-5 sm:p-6">
      {/* Who is in the room. The AI is always labelled. */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-[13px] text-mist">
          In this room: <span className="font-semibold text-ink">You</span> and{" "}
          <span className="font-semibold text-ink">NickBot</span>{" "}
          <span className="rounded-full border border-depth/60 px-2 py-0.5 text-[11px] font-bold uppercase tracking-[0.12em] text-depth">
            AI
          </span>
        </p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setQuiet(!quiet)}
            aria-pressed={quiet}
            className="glass rounded-full px-4 py-2 text-[13px] font-semibold transition hover:border-[#aaaaff]"
          >
            {quiet ? "Quiet mode on" : "Quiet mode"}
          </button>
          <button
            type="button"
            onClick={dismiss}
            className="rounded-full px-4 py-2 text-[13px] font-semibold text-mist transition hover:text-ink"
          >
            Dismiss NickBot
          </button>
        </div>
      </div>

      {/* The conversation. Screen readers hear new lines as they arrive. */}
      <ol aria-live="polite" className="mt-5 max-h-[340px] space-y-3 overflow-y-auto pr-1">
        {lines.length === 0 && !busy && (
          <li className="text-[14px] text-mist">
            {quiet || invitation === "wait"
              ? "NickBot is here and will wait until you speak to it."
              : "Say something whenever you like."}
          </li>
        )}
        {lines.map((line, i) => (
          <li key={i} className={line.from === "you" ? "text-right" : ""}>
            <span className="sr-only">{line.from === "you" ? "You:" : "NickBot (AI):"} </span>
            <span
              className={`inline-block max-w-[85%] rounded-2xl px-4 py-2.5 text-left text-[15px] leading-relaxed ${
                line.from === "you" ? "bg-night-2 text-ink" : "border border-depth/30 bg-depth-deep/30 text-ink"
              }`}
            >
              {line.text}
            </span>
          </li>
        ))}
        {busy && <li className="text-[14px] text-mist">NickBot is thinking…</li>}
      </ol>

      {problem && (
        <p role="alert" className="mt-3 text-[14px] text-highlight">
          {problem}
        </p>
      )}

      <form onSubmit={say} className="mt-4 flex gap-2">
        <label htmlFor={`${room}-say`} className="sr-only">
          Say something
        </label>
        <input
          id={`${room}-say`}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          maxLength={1000}
          autoComplete="off"
          placeholder={quiet ? "Write something (NickBot will wait)" : "Say something"}
          className="field flex-1 !py-3"
        />
        <button
          type="submit"
          disabled={busy || !draft.trim()}
          className="rounded-full bg-[linear-gradient(110deg,#4ee9ff,#629aff)] px-5 text-[14px] font-semibold text-midnight transition disabled:opacity-40"
        >
          Send
        </button>
      </form>

      <div className="mt-3 flex flex-wrap gap-2">
        {quiet && (
          <button
            type="button"
            onClick={() => ask(lines)}
            disabled={busy || lines.at(-1)?.from !== "you"}
            className="glass rounded-full px-4 py-2 text-[13px] font-semibold transition hover:border-[#aaaaff] disabled:opacity-40"
          >
            Ask NickBot
          </button>
        )}
        {getDrawing && (
          <button
            type="button"
            onClick={showDrawing}
            disabled={busy}
            className="glass rounded-full px-4 py-2 text-[13px] font-semibold transition hover:border-[#aaaaff] disabled:opacity-40"
          >
            Show NickBot my drawing
          </button>
        )}
      </div>
    </section>
  );
}
