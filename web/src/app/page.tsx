// The homepage. Sections follow the order in the brief:
// Opening → Featured app → All apps → Digital Lounge → Meet the team → Founder's note → Start a project.
//
// Milestone 2 gave every section its final look. Milestone 3 brings over today's
// homepage: the "Built with AI" strips, the seven-card team carousel and the
// founder's note, plus the page title, sharing details and search data.
// Milestone 4 makes the apps come from Supabase.

import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { ProductCard } from "@/components/ProductCard";
import { FeaturedBoreallis } from "@/components/FeaturedBoreallis";
import { ChromeArt } from "@/components/effects/ChromeArt";
import { BuiltWith } from "@/components/BuiltWith";
import { TeamCarousel } from "@/components/team/TeamCarousel";
import { homeJsonLd } from "@/lib/searchData";
import { getProducts } from "@/lib/catalogue";
import { site } from "@/lib/site";

// The same title, description and sharing picture as today's homepage.
const description =
  "Discover WebHub Apps, an independent studio creating web apps with human imagination and AI. Explore WebHub Hire, WebHub Master API and The Star Project.";

export const metadata: Metadata = {
  title: { absolute: "WebHub Apps · Independent App Studio" },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "WebHub Apps",
    title: "WebHub Apps · Independent App Studio",
    description: "Human imagination and AI, working together to build useful apps for everyday life.",
    url: "/",
    images: [
      {
        url: "/team/assets/share.jpg",
        width: 1200,
        height: 630,
        alt: "Meet the WebHub Apps team, with the chrome W logo in space",
      },
    ],
  },
  twitter: { card: "summary_large_image" },
};

// The app cards come from the catalogue (Supabase, or the backup copy).
// The page is kept and refreshed at most every 5 minutes, or right after a publish.
export const revalidate = 300;

export default async function HomePage() {
  const products = await getProducts();
  return (
    <>
      {/* Search data for Google: the studio, its founder and the AI tools it works with */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }} />

      {/* Opening: headline on the left, chrome W on the right.
          On phones the words and the action come first, the artwork after. */}
      <section
        id="home"
        aria-labelledby="home-title"
        className="relative grid min-h-[calc(100svh-120px)] items-center gap-6 pb-16 pt-8 lg:grid-cols-[1fr_1fr] lg:gap-0"
      >
        <div className="relative z-10 text-center lg:text-left">
          <p className="eyebrow">Independent app studio</p>
          <h1 id="home-title" className="display mt-7">
            Human Imagination.
            <br />
            Artificial Intelligence.
            <br />
            <span className="text-signature">Infinite Possibilities.</span>
          </h1>
          <p className="lead mx-auto mt-6 max-w-[28em] lg:mx-0">
            WebHub Apps brings human creativity and AI together to build beautiful, useful apps for everyday life.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-2 lg:justify-start">
            <Button href="/apps/">Explore apps</Button>
            <Button href="/start-a-project/" variant="quiet">
              Start a project
            </Button>
          </div>
        </div>

        <ChromeArt className="mx-auto w-[min(100%,470px)] lg:-mr-[12%] lg:w-[118%] lg:max-w-none" />
      </section>

      {/* The AI collaborators and the studio's tools, as on today's homepage */}
      <BuiltWith />

      {/* Featured app: one product gets the full width */}
      <section id="featured" aria-label="Featured app" className="scroll-mt-24 py-12 sm:py-20">
        <FeaturedBoreallis />
      </section>

      <Section
        id="apps"
        eyebrow="The catalogue"
        title="Our apps"
        intro="What each app does, where it stands and what to do next. No sign-in needed."
        className="bg-[radial-gradient(ellipse_at_70%_60%,#45178e40,transparent_55%)]"
      >
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </Section>

      {/* A small, quiet invitation to the Lounge */}
      <Section id="lounge" eyebrow="Digital Lounge" title="A place to spend time with no agenda.">
        <Link
          href="/lounge/observatory/"
          className="chrome-edge sheen group relative block overflow-hidden rounded-[32px] p-8 sm:p-12"
        >
          <span className="relative z-[2] block max-w-[34em] text-lg leading-relaxed text-mist">
            Watch the stars in the Observatory, meet friends at the Fireside or leave a sketch in the Atelier. Nobody
            has to explain why they&apos;re there.
          </span>
          <span className="relative z-[2] mt-6 inline-flex items-center gap-2 font-semibold text-action">
            Visit the Observatory
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current stroke-2 transition group-hover:translate-x-1">
              <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </Link>
      </Section>

      {/* Meet the team: the seven-card carousel from today's homepage */}
      <Section id="team" eyebrow="Human and AI collaboration" title="Meet the team">
        <TeamCarousel />
      </Section>

      {/* The founder's note, word for word from today's homepage */}
      <Section id="about" eyebrow="A note from the founder" title="A new beginning.">
        <div className="surface max-w-3xl rounded-[24px] p-8 sm:p-10">
          <div className="lead space-y-5 text-ink/90">
            <p>
              I&rsquo;m Nicolas Zapater-Lamadrid, the founder of WebHub Apps. I&rsquo;m a self-taught web developer,
              and I started this studio to see how far I could take an idea with a little curiosity and some help
              from AI.
            </p>
            <p>
              I work with AI tools to sketch out ideas, write code and check the results from different angles. I
              decide what to build, test it myself and take responsibility for what we release.
            </p>
            <p>Thanks for being here at the start.</p>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-2">
            <Button href={site.founderPage} variant="glass">
              About Nicolas
            </Button>
            <Button href="/#team" variant="quiet">
              Meet the team
            </Button>
          </div>
        </div>
      </Section>

      <Section
        id="start"
        eyebrow="Work with us"
        title="Have an app in mind?"
        intro="Tell us what problem you want to solve and who would use it. You'll get a reference number and the next step."
      >
        <Button href="/start-a-project/">Start a project</Button>
      </Section>
    </>
  );
}
