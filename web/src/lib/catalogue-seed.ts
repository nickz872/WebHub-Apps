// The website's backup copy of the catalogue.
//
// It holds the same published details as the first content in
// supabase/migrations/0002_catalogue.sql. The site uses it:
//   - while no Supabase project is connected (local work, previews), and
//   - while building, if the database can't be reached.
// After launch, keep it roughly in step with what's published, so a fresh
// build during a database outage still shows sensible pages.
//
// Every fact here comes from today's site or Boreallis's facts
// (api/_business.mjs). Nothing is invented: unknown things are left empty
// and the pages say so.

import type { Product } from "./catalogue";

export const seedProducts: Product[] = [
  {
    slug: "boreallis",
    name: "Boreallis",
    summary: "An AI receptionist that chats with visitors on a business's website.",
    description:
      "Boreallis chats with visitors on a business's website and answers from facts the owner provides. During the beta she only chats: no bookings, payments or passing messages along yet.",
    audience: "Owners who have a website but little web development knowledge.",
    status: "beta",
    statusLabel: "Now in beta",
    destination: "/boreallis/",
    preview: "/boreallis.webp",
    previewAlt: "Boreallis, shown as a glowing glass figure with a chat window.",
    privacyNote: null,
    supportUrl: null,
    offerTerms:
      "Free beta for the first 5 businesses. Setup and chat are free during the beta. The price after the beta and the beta's end date aren't decided yet.",
    announcement: "Boreallis is now in beta, free for the first 5 businesses.",
    announcedOn: null,
    accent: "cyan",
  },
  {
    slug: "webhub-hire",
    name: "WebHub Hire",
    summary: "Show employers what you can do, or find people with the practical skills your team needs.",
    description: "WebHub Hire is for people with hands-on skills and the employers who value them.",
    audience: "People with hands-on skills, and the employers who value them.",
    status: "in_development",
    statusLabel: "Launching soon",
    destination: "https://hire.webhubapps.com/",
    preview: null,
    previewAlt: null,
    privacyNote: null,
    supportUrl: null,
    offerTerms: null,
    announcement: null,
    announcedOn: null,
    accent: "violet",
  },
  {
    slug: "webhub-master-api",
    name: "WebHub Master API",
    summary: "Organize API keys by project, keep them in an encrypted vault and build a .env file for your app.",
    description: "WebHub Master API organizes API keys by project and builds the .env file an app needs.",
    audience: "People who build apps and keep API keys for several projects.",
    status: "in_development",
    statusLabel: "Preview available",
    destination: "https://master-api.webhubapps.com/",
    preview: null,
    previewAlt: null,
    privacyNote: null,
    supportUrl: null,
    offerTerms: null,
    announcement: null,
    announcedOn: null,
    accent: "magenta",
  },
  {
    slug: "the-star-project",
    name: "The Star Project",
    summary: "Get help navigating life’s challenges with a digital advocate and celebrate acts of kindness on the Star Feed.",
    description:
      "The Star Project is a digital advocate for people navigating hard situations, and a feed that recognizes acts of kindness.",
    audience: "People navigating hard situations, and anyone who wants to celebrate kindness.",
    status: "in_development",
    statusLabel: "In development",
    destination: "https://starproject.webhubapps.com/",
    preview: null,
    previewAlt: null,
    privacyNote: null,
    supportUrl: null,
    offerTerms: null,
    announcement: null,
    announcedOn: null,
    accent: "cyan",
  },
];
