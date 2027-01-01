// /boreallis/, Boreallis's own page, at the same address as today.
// The words, the beta offer and the email links are copied from today's page
// (boreallis/index.html). Only the look changes, to match the new site.
//
// Milestone 7: the beta section is a real form now (components/forms/BetaRequestForm),
// and the offer wording under it comes from the published catalogue, the same
// words the app page and Boreallis herself use.

import type { Metadata } from "next";
import { ChromeArt } from "@/components/effects/ChromeArt";
import { buttonClass } from "@/components/ui/Button";
import { TryButton } from "./TryButton";
import { BetaRequestForm } from "@/components/forms/BetaRequestForm";
import { getProduct } from "@/lib/catalogue";

export const revalidate = 300; // the offer comes from the catalogue

export const metadata: Metadata = {
  title: { absolute: "Boreallis · AI receptionist for your website · WebHub Apps" },
  description:
    "Boreallis is an AI receptionist who chats with visitors on your website and answers from the facts you give her. Free beta for the first 5 businesses.",
  alternates: { canonical: "/boreallis/" },
  openGraph: {
    type: "website",
    siteName: "WebHub Apps",
    title: "Meet Boreallis, the AI receptionist for your website",
    description: "She chats with your visitors and answers from the facts you give her. Free beta for the first 5 businesses.",
    url: "/boreallis/",
    images: ["/team/assets/share.jpg"],
  },
  twitter: { card: "summary_large_image" },
};

const does = [
  {
    title: "Works from your facts",
    text: "You tell her your services, hours, prices and policies. Those facts are what she answers from.",
    colour: "border-action",
  },
  {
    title: "Admits what she doesn’t know",
    text: "If your facts don’t cover a question, she’s told to say so instead of guessing.",
    colour: "border-depth",
  },
  {
    title: "Replies in your visitor’s language",
    text: "Someone can write to her in Spanish and get an answer in Spanish, even if your facts are in English.",
    colour: "border-highlight",
  },
];

const steps = [
  { title: "Send us a beta request", text: "Tell us your website address, what your business does and who to talk to." },
  {
    title: "Send us your facts",
    text: "Services, hours, prices, and the questions customers ask most. Leave out passwords and anything private.",
  },
  {
    title: "We add her to your site",
    text: "It takes one line of code. We’ll put it in with you, so you don’t need to know how.",
  },
  { title: "You test her first", text: "Ask her what your customers ask. She goes live when you’re happy with her answers." },
];

export default async function BoreallisPage() {
  // Her published catalogue details: the offer and whether she's taking beta requests.
  const product = await getProduct("boreallis").catch(() => undefined);
  const takingRequests = product?.status === "beta";

  return (
    <>
      {/* Her own little menu, as on today's page */}
      <nav aria-label="Boreallis" className="flex flex-wrap gap-x-6 gap-y-1 text-sm font-semibold text-[#babaca]">
        <a href="#what" className="py-2 hover:text-ink">
          What she does
        </a>
        <a href="#setup" className="py-2 hover:text-ink">
          Setup
        </a>
        <a href="#beta" className="py-2 hover:text-ink">
          Free beta
        </a>
      </nav>

      <section
        aria-labelledby="boreallis-title"
        className="grid items-center gap-8 pb-16 pt-8 lg:min-h-[min(calc(100svh-160px),860px)] lg:grid-cols-[1fr_1fr]"
      >
        <div className="text-center lg:text-left">
          <p className="eyebrow">Boreallis by WebHub Apps</p>
          <h1 id="boreallis-title" className="display mt-7">
            Your website,
            <br />
            <span className="text-signature">ready to answer.</span>
          </h1>
          <p className="lead mx-auto mt-6 max-w-[30em] lg:mx-0">
            Boreallis is an AI receptionist. She chats with visitors on your website and answers their questions from
            the facts you give her.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-2 lg:justify-start">
            <TryButton />
            <a href="#beta" className={buttonClass("quiet")}>
              Join the free beta
            </a>
          </div>
        </div>
        <ChromeArt
          src="/boreallis.webp"
          alt="Boreallis, a glowing glass orb with a friendly face"
          className="mx-auto w-[min(100%,400px)] lg:w-full"
        />
      </section>

      <section id="what" aria-labelledby="what-title" className="scroll-mt-24 border-t border-line-soft py-20 sm:py-28">
        <p className="eyebrow">What she does</p>
        <h2 id="what-title" className="heading mt-5">
          She answers the questions you keep getting.
        </h2>
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {does.map((item) => (
            <div key={item.title} className={`border-t-2 pt-6 ${item.colour}`}>
              <h3 className="text-xl font-bold tracking-[-0.03em]">{item.title}</h3>
              <p className="mt-3 text-mist">{item.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-12 max-w-[40em] text-mist">
          She’s an AI, she says so, and she can make mistakes. In this beta she only chats. She can’t book
          appointments, take payments or pass messages along yet.
        </p>
      </section>

      <section id="setup" aria-labelledby="setup-title" className="scroll-mt-24 border-t border-line-soft py-20 sm:py-28">
        <p className="eyebrow">Setup</p>
        <h2 id="setup-title" className="heading mt-5">
          You bring the facts. We do the technical part.
        </h2>
        <ol className="mt-12 max-w-[820px]">
          {steps.map((step, i) => (
            <li key={step.title} className="grid grid-cols-[46px_1fr] border-t border-white/10 py-6 sm:grid-cols-[62px_1fr]">
              <span aria-hidden="true" className="text-[32px] font-bold leading-none text-[#8fa8ff]">
                {i + 1}
              </span>
              <div>
                <h3 className="text-xl font-bold tracking-[-0.03em]">{step.title}</h3>
                <p className="mt-2 text-mist">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section
        id="beta"
        aria-labelledby="beta-title"
        className="scroll-mt-24 bg-[radial-gradient(ellipse_at_50%_60%,#45178e66,transparent_62%)] py-20 text-center sm:py-28"
      >
        <h2 id="beta-title" className="heading">
          Free for the first <span className="text-signature">5&nbsp;businesses.</span>
        </h2>
        <p className="lead mx-auto mt-6 max-w-[38em]">
          The beta is for owners who have a website and don’t want to deal with code. Setup and chat are free during
          the beta. All we ask is that you finish the four steps and tell us what to improve.
        </p>
        {product?.offerTerms && <p className="mx-auto mt-4 max-w-[38em] text-mist">{product.offerTerms}</p>}
        <div className="mx-auto mt-10 max-w-[760px]">
          {takingRequests ? (
            <BetaRequestForm appSlug="boreallis" appName="Boreallis" offerTerms={product?.offerTerms} />
          ) : (
            <p className="surface rounded-[28px] p-8 text-mist">The beta isn&apos;t taking new requests right now.</p>
          )}
        </div>
        <p className="mt-6 text-mist">
          Or write to{" "}
          <a href="mailto:contact@webhubapps.com?subject=Boreallis%20beta" className="text-action underline underline-offset-4">
            contact@webhubapps.com
          </a>
        </p>
      </section>
    </>
  );
}
