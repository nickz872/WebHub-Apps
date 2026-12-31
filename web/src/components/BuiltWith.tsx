// The two glass strips under today's homepage headline:
// "Built with AI" (the AI collaborators) and "Technology" (the studio's tools).
// Names, logos and labels are the same as on today's site.

type Logo = { name: string; logo: string; alt: string; mono?: boolean; note?: string };

const builtWithAI: Logo[] = [
  { name: "ChatGPT", logo: "/assets/openai.svg", alt: "OpenAI logo", mono: true },
  { name: "Claude", logo: "/assets/claude.svg", alt: "Claude logo" },
  { name: "Gemini", logo: "/assets/gemini.svg", alt: "Gemini logo" },
  { name: "manus", logo: "/assets/manus.svg", alt: "Manus logo", mono: true },
];

const technology: Logo[] = [
  { name: "GitHub", logo: "/assets/github.svg", alt: "GitHub logo", mono: true, note: "Source code" },
  { name: "Vercel", logo: "/assets/vercel.svg", alt: "Vercel logo", mono: true, note: "Hosting" },
  { name: "Supabase", logo: "/assets/supabase.svg", alt: "Supabase logo", note: "Database · Planned" },
  { name: "Stripe", logo: "/assets/stripe.svg", alt: "Stripe logo", note: "Payments · Planned" },
];

function Strip({ label, items }: { label: string; items: Logo[] }) {
  return (
    <aside
      aria-label={label}
      className="grid grid-cols-2 items-center gap-x-6 gap-y-5 rounded-[22px] border border-[#afbeff30] bg-[linear-gradient(110deg,#131d354d,#ffffff06,#33165344)] px-[7%] py-6 backdrop-blur-[16px] md:flex md:justify-between md:px-[4%] md:py-7"
    >
      <p className="col-span-2 text-center text-[11px] font-bold uppercase tracking-[0.21em] text-haze md:border-r md:border-white/20 md:pr-[4%] md:text-left md:leading-8">
        {label}
      </p>
      {items.map((item) => (
        <p
          key={item.name}
          className="flex items-center justify-center gap-2.5 text-[16px] font-semibold tracking-[-0.045em] text-[#e1e2f2] md:text-[clamp(18px,1.7vw,30px)]"
        >
          {/* "mono" logos are black in the file, so they're flipped to white on the dark page */}
          <img src={item.logo} alt={item.alt} width={32} height={32} className={`w-[1.38em] ${item.mono ? "opacity-90 invert" : ""}`} />
          <span className="flex flex-col leading-tight">
            {item.name}
            {item.note && <small className="text-[11px] font-medium tracking-normal text-haze md:text-[12px]">{item.note}</small>}
          </span>
        </p>
      ))}
    </aside>
  );
}

export function BuiltWith() {
  return (
    <div className="grid gap-4">
      <Strip label="Built with AI" items={builtWithAI} />
      <Strip label="Technology" items={technology} />
    </div>
  );
}
