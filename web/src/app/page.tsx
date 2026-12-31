// The homepage. Sections follow the order in the brief:
// Opening → Featured app → All apps → Digital Lounge → Meet the team → Founder's note → Start a project.
// Milestone 3 moves today's chrome W, star field, team carousel and founder's note in here.

import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/lib/catalogue";
import { site } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      {/* Opening */}
      <section id="home" aria-labelledby="home-title" className="grid min-h-[70svh] items-center gap-10 py-16 md:grid-cols-2">
        <div>
          <h1 id="home-title" className="text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
            {site.headline}
          </h1>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button href="/apps/">Explore apps</Button>
            <Button href="/start-a-project/" variant="quiet">
              Start a project
            </Button>
          </div>
        </div>
        {/* The chrome W artwork goes here in Milestone 3. */}
        <div aria-hidden="true" className="hidden aspect-square rounded-full border border-line bg-glass md:block" />
      </section>

      <Section id="featured" title="Featured app">
        <p>Boreallis gets the full width here, with a live demo conversation (Milestone 4).</p>
      </Section>

      <Section id="apps" title="Our apps">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </Section>

      <Section id="lounge" title="Digital Lounge">
        <p>A small invitation to the Lounge goes here (Milestone 6).</p>
        <div className="mt-6">
          <Button href="/lounge/" variant="quiet">
            Enter the Lounge
          </Button>
        </div>
      </Section>

      <Section id="team" title="Meet the team">
        <p>The seven-member team carousel moves here from today&apos;s homepage (Milestone 3).</p>
      </Section>

      <Section id="about" title="Founder's note">
        <p>
          Nicolas&apos;s personal note goes here, with a link to{" "}
          <a href={site.founderPage} className="text-ink underline underline-offset-4 hover:text-action">
            his full biography
          </a>
          .
        </p>
      </Section>

      <Section id="start" title="Start a project">
        <p>Have an app in mind? Tell us what problem you want to solve.</p>
        <div className="mt-6">
          <Button href="/start-a-project/">Start a project</Button>
        </div>
      </Section>
    </>
  );
}
