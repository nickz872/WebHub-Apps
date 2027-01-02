"use client";

// The featured app on the homepage: Boreallis gets the full width.
// A softly lit glass panel holds a real conversation with her (Milestone 7):
// press "How do I join the beta?" or type a question, and her answer can end
// with a button straight to the beta request form.
//
// She answers through /api/agent, the same as the chat in the corner. If she
// isn't connected on this copy of the site, the beta question gets a clearly
// labelled sample answer instead, so the journey can still be followed.

import { useRef, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

type Action = { label: string; href: string };
type Message = { from: "visitor" | "boreallis"; text: string; actions?: Action[]; sample?: boolean };

const opening: Message[] = [
  { from: "boreallis", text: "Hi, I'm Boreallis. Ask me anything about WebHub Apps, or how to join my beta." },
];

const question = "How do I join the beta?";
const sampleAnswer: Message = {
  from: "boreallis",
  text: "Send a beta request with your business name and website. Nicolas reviews each one personally and replies by email.",
  actions: [{ label: "Request beta access", href: "/boreallis/#beta" }],
  sample: true,
};

async function ask(history: Message[]): Promise<Message> {
  try {
    const r = await fetch("/api/agent/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        history: history.slice(-12).map((m) => ({ role: m.from === "visitor" ? "user" : "agent", text: m.text })),
      }),
      signal: AbortSignal.timeout(30_000),
    });
    if (r.status === 503) {
      const last = history.at(-1)?.text ?? "";
      return /beta/i.test(last)
        ? sampleAnswer
        : { from: "boreallis", text: "I'm not connected on this page yet, so I can't answer that today.", sample: true };
    }
    if (r.status === 429) return { from: "boreallis", text: "I've reached my limit for the moment. Please try again a little later." };
    const out = await r.json();
    if (!r.ok || typeof out.text !== "string") throw new Error("no answer");
    const actions = Array.isArray(out.actions)
      ? out.actions.filter((a: Action) => typeof a?.href === "string" && /^\/(?!\/)/.test(a.href))
      : [];
    return { from: "boreallis", text: out.text, actions };
  } catch {
    return { from: "boreallis", text: "Sorry, I couldn't connect just now. Please try again." };
  }
}

export function FeaturedBoreallis() {
  const [messages, setMessages] = useState<Message[]>(opening);
  const [thinking, setThinking] = useState(false);
  const [draft, setDraft] = useState("");
  const turn = useRef(0);
  const askedBeta = messages.some((m) => m.from === "visitor" && m.text === question);

  async function send(text: string) {
    text = text.trim().slice(0, 1000);
    if (!text || thinking) return;
    const id = ++turn.current;
    const history: Message[] = [...messages, { from: "visitor", text }];
    setMessages(history);
    setDraft("");
    setThinking(true);
    const reply = await ask(history);
    if (id !== turn.current) return; // "Start over" was pressed meanwhile
    setMessages([...history, reply]);
    setThinking(false);
  }

  function startOver() {
    turn.current++;
    setThinking(false);
    setMessages(opening);
  }

  return (
    <div className="relative overflow-hidden rounded-[32px] border border-[#afbeff30] bg-[linear-gradient(110deg,#131d354d,#ffffff06,#33165344)] p-6 sm:p-10 lg:p-14">
      {/* Soft violet light behind the panel */}
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-depth-deep/40 blur-[90px]" />

      <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        {/* Words first on phones, so the action is above the artwork */}
        <div>
          <p className="eyebrow">Featured app</p>
          <h3 className="heading mt-5">
            Meet <span className="text-signature">Boreallis</span>
          </h3>
          <p className="lead mt-5 max-w-[30em]">
            An AI receptionist that chats with visitors on a business&apos;s website and answers from the facts the
            owner provides.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
            <Button href="/boreallis/#beta">Request beta access</Button>
            <Button href="/boreallis/" variant="quiet">
              How it works
            </Button>
          </div>
        </div>

        {/* The conversation panel */}
        <div className="relative">
          <img
            src="/boreallis.webp"
            alt=""
            width={1000}
            height={797}
            className="pointer-events-none absolute -right-4 -top-14 z-10 w-28 animate-[float_6s_ease-in-out_infinite_alternate] mix-blend-screen sm:-top-16 sm:w-36"
          />
          {/* data-keep-clear: the chat in the corner steps aside so it never covers this panel */}
          <div data-keep-clear className="glass sheen relative rounded-[28px] p-4 shadow-[0_0_60px_#629aff1f] sm:p-6">
            <div className="flex items-baseline gap-3 border-b border-line-soft pb-3 pr-24">
              <p className="text-sm font-semibold text-ink">Boreallis</p>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-haze">Try her here</p>
            </div>

            {/* aria-live reads new messages aloud to screen-reader users */}
            <ol aria-live="polite" className="relative z-[2] mt-4 flex min-h-56 flex-col gap-3">
              {messages.map((message, i) => (
                <li key={i} className={`flex max-w-[85%] flex-col gap-2 ${message.from === "visitor" ? "self-end items-end" : "self-start items-start"}`}>
                  <p
                    className={`animate-[rise_.5s_var(--ease-calm)] rounded-2xl px-4 py-3 text-[15px] leading-relaxed ${
                      message.from === "visitor"
                        ? "rounded-br-md bg-[linear-gradient(110deg,#4ee9ff,#629aff)] text-midnight"
                        : "rounded-bl-md bg-night text-ink"
                    }`}
                  >
                    <span className="sr-only">{message.from === "visitor" ? "You: " : "Boreallis: "}</span>
                    {message.text}
                  </p>
                  {message.sample && (
                    <span className="text-xs text-haze">Sample answer: she isn&apos;t connected on this copy of the site yet.</span>
                  )}
                  {message.actions?.map((a) => (
                    <Link
                      key={a.href}
                      href={a.href}
                      className="rounded-full border border-action/40 bg-night px-4 py-2 text-sm font-semibold text-action transition hover:border-action"
                    >
                      {a.label}
                    </Link>
                  ))}
                </li>
              ))}
              {thinking && (
                <li className="self-start rounded-2xl rounded-bl-md bg-night px-4 py-3 text-[15px] text-mist">
                  Boreallis is thinking…
                </li>
              )}
            </ol>

            <div className="relative z-[2] mt-4 border-t border-line-soft pt-4">
              <div className="flex flex-wrap gap-2">
                {!askedBeta && (
                  <button
                    type="button"
                    onClick={() => send(question)}
                    disabled={thinking}
                    className="rounded-full border border-action/40 bg-night px-4 py-2 text-sm font-semibold text-action transition hover:border-action"
                  >
                    {question}
                  </button>
                )}
                {messages.length > 1 && (
                  <button
                    type="button"
                    onClick={startOver}
                    className="rounded-full px-3 py-2 text-sm font-semibold text-mist transition hover:text-ink"
                  >
                    Start over
                  </button>
                )}
              </div>
              <form
                className="mt-3 flex gap-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  send(draft);
                }}
              >
                <label htmlFor="featured-ask" className="sr-only">
                  Ask Boreallis a question
                </label>
                <input
                  id="featured-ask"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  maxLength={1000}
                  autoComplete="off"
                  placeholder="Ask Boreallis"
                  className="field flex-1 !py-2.5"
                />
                <button
                  type="submit"
                  disabled={thinking || !draft.trim()}
                  className="rounded-full bg-[linear-gradient(110deg,#4ee9ff,#629aff)] px-5 text-sm font-semibold text-midnight disabled:opacity-50"
                >
                  Send
                </button>
              </form>
              <p className="mt-3 text-xs text-haze">She&apos;s an AI and can make mistakes. Please don&apos;t share private details.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
