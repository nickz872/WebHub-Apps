// Nicolas's biography, at the same address as today: /nicolas-zapater-lamadrid/.
// Every word, link, title and piece of search data is copied from today's page
// (nicolas-zapater-lamadrid/index.html). Only the look changes, to match the new site.

import type { Metadata } from "next";
import { founderJsonLd } from "@/lib/searchData";

const title = "Nicolas Zapater-Lamadrid | Founder of WebHub Apps";

export const metadata: Metadata = {
  title: { absolute: title },
  description:
    "Nicolas Zapater-Lamadrid (Nick Zapater) is a self-taught web developer in Florida and the founder of WebHub Apps. See what he’s building and how he works.",
  authors: [{ name: "Nicolas Zapater-Lamadrid" }],
  alternates: { canonical: "/nicolas-zapater-lamadrid/" },
  openGraph: {
    type: "profile",
    siteName: "WebHub Apps",
    title,
    description: "Self-taught web developer in Florida and founder of WebHub Apps.",
    url: "/nicolas-zapater-lamadrid/",
    firstName: "Nicolas",
    lastName: "Zapater-Lamadrid",
    images: [
      {
        url: "/nicolas-zapater-lamadrid/share.jpg",
        width: 1200,
        height: 630,
        alt: "Nicolas Zapater-Lamadrid, founder of WebHub Apps",
      },
    ],
  },
  twitter: { card: "summary_large_image" },
};

// What Nicolas is building, with each project's stage, as listed on today's page.
const projects = [
  {
    name: "WebHub Hire",
    href: "https://hire.webhubapps.com/",
    about: "A place for people with hands-on skills and the employers who value them. Launching soon.",
  },
  {
    name: "WebHub Master API",
    href: "https://master-api.webhubapps.com/",
    about: "Organizes API keys by project and builds the .env file an app needs. Preview available.",
  },
  {
    name: "The Star Project",
    href: "https://starproject.webhubapps.com/",
    about:
      "A digital advocate for people navigating hard situations, and a feed that recognizes acts of kindness. In development.",
  },
  {
    name: "MasterKey-API",
    href: "https://github.com/nickz872/MasterKey-API",
    about: "One place to connect tools, give each app its own key and watch every call. Clickable prototype.",
  },
  {
    name: "NickBot 1.0",
    href: "https://github.com/nickz872/NickBot-1.0",
    about: "An AI assistant designed to say when it’s uncertain and admit when it’s wrong. Early prototype.",
  },
];

const linkClass = "text-action underline-offset-4 hover:underline";
const h2Class = "text-[clamp(25px,3.6vw,36px)] font-bold tracking-[-0.04em]";

export default function FounderPage() {
  return (
    <div className="mx-auto max-w-[1000px]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(founderJsonLd) }} />

      <div className="py-[clamp(48px,9vw,110px)]">
        <h1 className="display">
          Nicolas <span className="text-signature">Zapater-Lamadrid</span>
        </h1>
        <p className="mt-6 max-w-[34em] text-[clamp(18px,2.4vw,23px)] leading-relaxed text-ink/90">
          Nicolas Zapater-Lamadrid is a self-taught web developer in Florida and the founder of WebHub Apps, an
          independent app studio. He also goes by Nick Zapater.
        </p>
      </div>

      <section aria-labelledby="building" className="border-t border-line-soft py-12">
        <h2 id="building" className={h2Class}>
          What I’m building
        </h2>
        <p className="mt-4 max-w-[38em] text-mist">These projects are at different stages, and none is a finished product yet.</p>
        <ul className="mt-4 divide-y divide-white/10">
          {projects.map((project) => (
            <li key={project.name} className="grid gap-1 py-5 sm:grid-cols-[15em_1fr] sm:gap-7">
              <a href={project.href} className={`text-lg font-bold ${linkClass}`}>
                {project.name}
              </a>
              <span className="text-mist">{project.about}</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="how" className="border-t border-line-soft py-12">
        <h2 id="how" className={h2Class}>
          How I work
        </h2>
        <div className="mt-4 max-w-[38em] space-y-4 text-mist">
          <p>
            I started WebHub Apps because I like figuring out how things work and building tools that make everyday
            problems a little easier. I’m still learning with every app I build.
          </p>
          <p>
            I use AI tools to explore ideas, write code and check the work from different angles. I decide what we
            build, test it myself and take responsibility for what we put out. When something doesn’t work, I’d
            rather say so and fix it than call it done.
          </p>
          <p>We call this Human and Artificial Intelligence Collaboration, or HAI.</p>
        </div>
      </section>

      <section aria-labelledby="facts" className="border-t border-line-soft py-12">
        <h2 id="facts" className={h2Class}>
          Quick facts
        </h2>
        <dl className="mt-4 grid gap-x-7 gap-y-1 sm:grid-cols-[15em_1fr] sm:gap-y-3">
          <dt className="text-haze">Full name</dt>
          <dd className="mb-3 sm:mb-0">Nicolas Zapater-Lamadrid</dd>
          <dt className="text-haze">Also known as</dt>
          <dd className="mb-3 sm:mb-0">Nick Zapater, Nicolas Zapater</dd>
          <dt className="text-haze">Role</dt>
          <dd className="mb-3 sm:mb-0">
            Founder,{" "}
            <a href="/" className={linkClass}>
              WebHub Apps
            </a>
          </dd>
          <dt className="text-haze">Based in</dt>
          <dd className="mb-3 sm:mb-0">Florida, United States</dd>
          <dt className="text-haze">Code</dt>
          <dd>
            <a rel="me" href="https://github.com/nickz872" className={linkClass}>
              github.com/nickz872
            </a>
          </dd>
        </dl>
      </section>
    </div>
  );
}
