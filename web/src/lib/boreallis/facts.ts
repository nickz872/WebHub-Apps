// What Boreallis knows, in one place (Milestone 7).
//
// Two parts:
//   1. studioFacts: the studio, the founder and how Boreallis's beta works.
//      Copied from api/_business.mjs on today's live site. Edit it here.
//   2. The apps: built from the PUBLISHED catalogue (lib/catalogue.ts), the same
//      details the homepage, /apps/ and every app page show. Publish a change in
//      Supabase and her next answers use it. Drafts never reach her.
//
// Only write things any visitor may read: this repository is public.

import type { Product } from "@/lib/catalogue";
import { site } from "@/lib/site";

export const studioFacts = `
Business: WebHub Apps, an independent app studio in Florida, United States. Website: webhubapps.com
What it does: brings human creativity and AI together to build useful apps for everyday life.
Founder: Nicolas Zapater-Lamadrid, also known as Nick Zapater, a self-taught web developer. He decides what gets built, tests it himself and takes responsibility for it. His page: webhubapps.com/nicolas-zapater-lamadrid
How they work: Nicolas uses AI tools to explore ideas, write code and check work from different angles. They call it Human and Artificial Intelligence Collaboration, or HAI. The Team section of the homepage introduces them.

Contact: ${site.contactEmail}

About you, Boreallis: you chat with visitors on a business's website and answer from facts the owner provides. You only chat in text on websites. You don't answer phone calls.
How a business joins your beta: 1) send a beta request with the form on webhubapps.com/boreallis (business name, website, what they do, their name and email), 2) send services, hours, prices and common questions, 3) WebHub Apps adds one line of code to the site together with the owner, 4) the owner tests the answers before going live.
Beta requests: every request starts as pending. Nicolas reviews each one himself and replies by email. Sending a request does not reserve a place; a place is confirmed only when he approves it. You can't see anyone's request or whether it was approved.

Forms visitors can use on this website. Each one gives them a reference number, and Nicolas replies by email:
- Beta request form, for the Boreallis beta: webhubapps.com/boreallis
- Start a project form, to ask WebHub Apps to build an app: webhubapps.com/start-a-project
- Support form, for help with an app, an account or anything else: webhubapps.com/support
- Signed-in customers can see their requests and where they stand in My WebHub: webhubapps.com/account

Also in the works, not in the app catalogue yet:
- MasterKey-API: one place to connect tools, give each app its own key and watch every call. Clickable prototype.
- NickBot 1.0: an AI assistant designed to say when it is uncertain and admit when it is wrong. Early prototype.

Not known: prices after any beta, launch dates, opening hours, phone number.
`.trim();

/** One app as Boreallis reads it, from the published catalogue. */
function appFacts(p: Product): string {
  const lines = [`- ${p.name}: ${p.summary}`];
  if (p.statusLabel) lines.push(`  Where it stands: ${p.statusLabel}.`);
  if (p.audience) lines.push(`  Who it's for: ${p.audience}`);
  if (p.description && p.description !== p.summary) lines.push(`  More: ${p.description}`);
  if (p.offerTerms) lines.push(`  The offer: ${p.offerTerms}`);
  lines.push(`  Its page on this site: webhubapps.com/apps/${p.slug}`);
  if (p.destination.startsWith("http")) lines.push(`  Where the app lives: ${p.destination.replace(/^https?:\/\//, "").replace(/\/$/, "")}`);
  return lines.join("\n");
}

/** Everything Boreallis may say, with the apps taken from the published catalogue. */
export function buildFacts(products: Product[]): string {
  const apps = products.length
    ? products.map(appFacts).join("\n")
    : "- The app list can't be read right now. Suggest webhubapps.com/apps.";
  return `${studioFacts}\n\nOur apps (the published catalogue). None is a finished product yet unless it says so:\n${apps}`;
}

// The buttons Boreallis can add under an answer. She ends a reply with one of
// these tags, the server removes the tag and the chat shows a button instead.
export const chatActions = {
  beta: { label: "Request beta access", href: "/boreallis/#beta" },
  project: { label: "Start a project", href: "/start-a-project/" },
  support: { label: "Get help", href: "/support/" },
  apps: { label: "See our apps", href: "/apps/" },
  account: { label: "Open My WebHub", href: "/account/" },
} as const;

export type ChatActionKey = keyof typeof chatActions;

/** Removes the tags from her reply and returns the buttons they stand for (at most two). */
export function takeActions(text: string): { text: string; actions: { label: string; href: string }[] } {
  const found: ChatActionKey[] = [];
  const clean = text
    .replace(/\[\[?(beta|project|support|apps|account)\]\]?/gi, (_, key: string) => {
      const k = key.toLowerCase() as ChatActionKey;
      if (!found.includes(k)) found.push(k);
      return "";
    })
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\s{2,}/g, " ")
    .trim();
  return { text: clean, actions: found.slice(0, 2).map((k) => chatActions[k]) };
}
