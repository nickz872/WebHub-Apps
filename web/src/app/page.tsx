// The homepage. Sections follow the order in the brief:
// Opening → Featured app → All apps → Digital Lounge → Meet the team → Founder's note → Start a project.
//
// Milestone 2 gives every section its final look. Milestone 3 brings over the
// real team carousel and founder's note; Milestone 4 makes the apps come from Supabase.

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { ProductCard } from "@/components/ProductCard";
import { FeaturedBoreallis } from "@/components/FeaturedBoreallis";
import { ChromeArt } from "@/components/effects/ChromeArt";
import { products } from "@/lib/catalogue";
import { site } from "@/lib/site";

export default function HomePage() {
  return (
    <>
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

      <Section
        id="team"
        eyebrow="Meet the team"
        title={
          <>
            One human, <span className="text-signature">six AI collaborators</span>.
          </>
        }
        intro="The seven-card team carousel moves here from today's homepage in Milestone 3, with swipe, keyboard controls and the full introductions."
      />

      <Section id="about" eyebrow="Founder's note" title="Built with care, one app at a time.">
        <div className="surface max-w-3xl rounded-[24px] p-8 sm:p-10">
          <p className="lead text-ink/90">
            Nicolas&apos;s personal note arrives in Milestone 3. It sits on a solid panel like this one, so long text
            is always easy to read.
          </p>
          <p className="mt-6">
            <Link href={site.founderPage} className="font-semibold text-action underline-offset-[6px] hover:underline">
              Read Nicolas&apos;s full biography
            </Link>
          </p>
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
