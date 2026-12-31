// /design/: the design system on one page, so anyone can check the look
// before it's used in later milestones. Not linked from the main navigation.

import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { StatusPill } from "@/components/ui/StatusPill";
import { ChromeArt } from "@/components/effects/ChromeArt";

export const metadata: Metadata = { title: "Design system" };

const colours = [
  { name: "Midnight", hex: "#03040c", role: "Page background" },
  { name: "Night", hex: "#0b0d1d", role: "Solid panels behind text" },
  { name: "Ink", hex: "#f7f8ff", role: "Main text" },
  { name: "Mist", hex: "#b5b7cc", role: "Body text" },
  { name: "Cyan", hex: "#4ee9ff", role: "Actions only" },
  { name: "Violet", hex: "#aa80ff", role: "Depth and glow" },
  { name: "Magenta", hex: "#f28bfa", role: "Small highlights" },
];

export default function DesignPage() {
  return (
    <div className="py-16 sm:py-24">
      <p className="eyebrow">Milestone 2</p>
      <h1 className="display mt-6">
        The <span className="text-signature">design system</span>
      </h1>
      <p className="lead mt-5 max-w-[36em]">
        Every colour, font and effect the new site uses, taken from today&apos;s webhubapps.com.
      </p>

      {/* Colours */}
      <h2 className="heading mt-20 text-[28px]">Colours</h2>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {colours.map((c) => (
          <li key={c.name} className="surface overflow-hidden rounded-[20px]">
            <div className="h-20 border-b border-line-soft" style={{ background: c.hex }} />
            <div className="p-4">
              <p className="font-semibold">{c.name}</p>
              <p className="text-sm text-mist">{c.role}</p>
              <p className="mt-1 font-mono text-xs text-[#8b8ea8]">{c.hex}</p>
            </div>
          </li>
        ))}
        <li className="surface overflow-hidden rounded-[20px]">
          <div className="h-20 bg-[linear-gradient(100deg,#4ee9ff,#629aff_35%,#aa80ff_68%,#f28bfa)]" />
          <div className="p-4">
            <p className="font-semibold">Signature gradient</p>
            <p className="text-sm text-mist">Key words in headlines</p>
          </div>
        </li>
      </ul>

      {/* Type */}
      <h2 className="heading mt-20 text-[28px]">Type: Plus Jakarta Sans</h2>
      <div className="surface mt-8 space-y-6 rounded-[24px] p-8">
        <p className="eyebrow">Small label</p>
        <p className="display">Display headline</p>
        <p className="heading">Section heading</p>
        <p className="lead max-w-[36em]">Lead text for introductions. Generous line height keeps it calm and easy to read.</p>
        <p className="max-w-[40em] leading-relaxed text-mist">Body text for everything else.</p>
      </div>

      {/* Actions */}
      <h2 className="heading mt-20 text-[28px]">Actions</h2>
      <div className="surface mt-8 flex flex-wrap items-center gap-6 rounded-[24px] p-8">
        <Button href="/apps/">Primary action</Button>
        <Button href="/start-a-project/" variant="quiet">
          Quiet link
        </Button>
        <Button href="/lounge/" variant="glass">
          Glass button
        </Button>
        <StatusPill status="beta" />
        <StatusPill status="available" />
        <StatusPill status="in_development" />
      </div>
      <p className="mt-4 text-sm text-[#8b8ea8]">Press Tab to see the cyan focus ring on each one.</p>

      {/* Surfaces */}
      <h2 className="heading mt-20 text-[28px]">Surfaces</h2>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        <div className="glass rounded-[24px] p-8">
          <p className="font-semibold">Glass</p>
          <p className="mt-2 text-sm text-mist">For artwork frames and decoration.</p>
        </div>
        <div className="surface rounded-[24px] p-8">
          <p className="font-semibold">Solid surface</p>
          <p className="mt-2 text-sm text-mist">For anything people read or fill in.</p>
        </div>
        <div className="chrome-edge sheen rounded-[24px] p-8">
          <p className="relative z-[2] font-semibold">Chrome edge</p>
          <p className="relative z-[2] mt-2 text-sm text-mist">With the moving reflection.</p>
        </div>
      </div>

      {/* Form field */}
      <h2 className="heading mt-20 text-[28px]">Form field</h2>
      <div className="surface mt-8 max-w-xl rounded-[24px] p-8">
        <label htmlFor="sample" className="block text-[15px] font-semibold">
          Sample field
        </label>
        <input id="sample" className="field mt-2.5" placeholder="Type here" />
      </div>

      {/* Motion */}
      <h2 className="heading mt-20 text-[28px]">Motion</h2>
      <div className="mt-8 grid items-center gap-10 md:grid-cols-[1fr_1fr]">
        <div className="lead max-w-[30em] space-y-4">
          <p>The chrome W floats, catches a moving reflection and tilts towards the mouse.</p>
          <p>
            Press <strong className="text-ink">Motion on</strong> at the top to stop every animation. Phones and
            computers set to reduce motion get the still version automatically. Sound always starts off.
          </p>
        </div>
        <ChromeArt className="mx-auto w-[min(100%,420px)]" />
      </div>
    </div>
  );
}
