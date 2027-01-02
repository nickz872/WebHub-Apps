// One place for the site's name, navigation and route plan.
// Pages, the header and the footer all read from here, so a link only changes once.

export const site = {
  name: "WebHub Apps",
  url: "https://www.webhubapps.com",
  headline: "Human Imagination. Artificial Intelligence. Infinite Possibilities.",
  founder: "Nicolas Zapater-Lamadrid",
  founderPage: "/nicolas-zapater-lamadrid/",
  contactEmail: "contact@webhubapps.com",
};

export type NavLink = { label: string; href: string };

// Main navigation, in the order visitors see it.
export const mainNav: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Our apps", href: "/apps/" },
  { label: "Boreallis", href: "/boreallis/" },
  { label: "Lounge", href: "/lounge/" },
  { label: "Team", href: "/#team" },
  { label: "About", href: "/#about" },
];

// Footer links, including the pages that open later milestones.
export const footerNav: NavLink[] = [
  { label: "Start a project", href: "/start-a-project/" },
  { label: "Get help", href: "/support/" },
  { label: "My WebHub", href: "/account/" },
  { label: "Store", href: "/store/" },
  { label: "About Nicolas", href: "/nicolas-zapater-lamadrid/" },
  { label: "Design system", href: "/design/" },
];

// The homepage sections, in order. Each `id` is also an address like /#apps,
// so links that work on today's site keep working on the new one.
export const homeSections = [
  { id: "home", title: "Opening" },
  { id: "featured", title: "Featured app" },
  { id: "apps", title: "All apps" },
  { id: "lounge", title: "Digital Lounge" },
  { id: "team", title: "Meet the team" },
  { id: "about", title: "Founder's note" },
  { id: "start", title: "Start a project" },
] as const;
