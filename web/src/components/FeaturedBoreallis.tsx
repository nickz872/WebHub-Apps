"use client";

// The featured app on the homepage: Boreallis gets the full width.
// A softly lit glass panel holds a sample conversation. Pressing the suggested
// question adds a sample answer that points to the beta request.
//
// Everything here is sample text for the Milestone 2 look.
// Milestone 7 connects the real assistant; Milestone 4 supplies the real offer wording.

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

type Message = { from: "visitor" | "boreallis"; text: string };

const opening: Message[] = [
  { from: "boreallis", text: "Hi, I'm Boreallis. I can answer questions about this business, any time of day." },
];

const question = "How do I join the beta?";
const answer =
  "Happy to help. Send a beta request with your business name and website, and Nicolas reviews each one personally.";

export function FeaturedBoreallis() {
  const [messages, setMessages] = useState<Message[]>(opening);
  const asked = messages.length > 1;

  function ask() {
    setMessages([...opening, { from: "visitor", text: question }, { from: "boreallis", text: answer }]);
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
            <Button href="/apps/boreallis/">Request beta access</Button>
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
          <div className="glass sheen relative rounded-[28px] p-4 shadow-[0_0_60px_#629aff1f] sm:p-6">
            <div className="flex items-baseline gap-3 border-b border-line-soft pb-3 pr-24">
              <p className="text-sm font-semibold text-ink">Boreallis</p>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-haze">Sample chat</p>
            </div>

            {/* aria-live reads new messages aloud to screen-reader users */}
            <ol aria-live="polite" className="relative z-[2] mt-4 flex min-h-56 flex-col gap-3">
              {messages.map((message, i) => (
                <li
                  key={i}
                  className={`max-w-[85%] animate-[rise_.5s_var(--ease-calm)] rounded-2xl px-4 py-3 text-[15px] leading-relaxed ${
                    message.from === "visitor"
                      ? "self-end rounded-br-md bg-[linear-gradient(110deg,#4ee9ff,#629aff)] text-midnight"
                      : "self-start rounded-bl-md bg-night text-ink"
                  }`}
                >
                  <span className="sr-only">{message.from === "visitor" ? "You: " : "Boreallis: "}</span>
                  {message.text}
                </li>
              ))}
            </ol>

            <div className="relative z-[2] mt-4 flex flex-wrap gap-2 border-t border-line-soft pt-4">
              {asked ? (
                <Link
                  href="/apps/boreallis/"
                  className="rounded-full bg-night px-4 py-2 text-sm font-semibold text-action transition hover:bg-night-2"
                >
                  Go to the beta request
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={ask}
                  className="rounded-full border border-action/40 bg-night px-4 py-2 text-sm font-semibold text-action transition hover:border-action"
                >
                  {question}
                </button>
              )}
              {asked && (
                <button
                  type="button"
                  onClick={() => setMessages(opening)}
                  className="rounded-full px-3 py-2 text-sm font-semibold text-mist transition hover:text-ink"
                >
                  Start over
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
