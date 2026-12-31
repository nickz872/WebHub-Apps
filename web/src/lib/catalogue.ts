// The app catalogue. For now this is a short placeholder list written by hand.
// In Milestone 4 the same shape comes from Supabase (the `products` table),
// and this list becomes the fallback if the database can't be reached.

export type ReleaseStatus = "available" | "beta" | "in_development";

export type Product = {
  slug: string; // used in the address, like /apps/boreallis/
  name: string;
  summary: string; // one sentence for cards
  status: ReleaseStatus;
  destination: string; // where the app itself lives (each app keeps its own domain)
  // Added in Milestone 2 so the product page has something to show.
  // Sample wording for the preview; the real details come from Supabase in Milestone 4.
  audience: string; // who the app is for
  accent: "cyan" | "violet" | "magenta"; // the colour of the card's glow
  preview?: string; // a picture of the app, if we have one
};

export const products: Product[] = [
  {
    slug: "boreallis",
    name: "Boreallis",
    summary: "An AI receptionist that chats with visitors on a business's website.",
    status: "beta",
    destination: "/boreallis/",
    audience: "Small businesses that want their website to greet and answer visitors.",
    accent: "cyan",
    preview: "/boreallis.webp",
  },
  {
    slug: "webhub-hire",
    name: "WebHub Hire",
    summary: "Show employers what you can do, or find people with the practical skills your team needs.",
    status: "in_development",
    destination: "https://hire.webhubapps.com/",
    audience: "People looking for work, and teams looking for practical skills.",
    accent: "violet",
  },
  {
    slug: "webhub-master-api",
    name: "WebHub Master API",
    summary: "Organize API keys by project and build the .env file an app needs.",
    status: "in_development",
    destination: "https://master-api.webhubapps.com/",
    audience: "Developers who juggle API keys across several projects.",
    accent: "magenta",
  },
  {
    slug: "the-star-project",
    name: "The Star Project",
    summary: "A digital advocate for hard situations, and a feed that celebrates acts of kindness.",
    status: "in_development",
    destination: "https://starproject.webhubapps.com/",
    audience: "Anyone who needs an advocate, and anyone who wants to celebrate kindness.",
    accent: "cyan",
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

// The one action a visitor sees on a product, chosen by its release status.
export function primaryAction(status: ReleaseStatus): string {
  if (status === "available") return "Open app";
  if (status === "beta") return "Request beta access";
  return "Get updates";
}
