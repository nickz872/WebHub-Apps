// The seven team members, word for word from today's homepage (index.html, #team).
// The carousel in components/team/ reads this list. To change a card, change it here.
//
// Each introduction is a list of paragraphs. A paragraph can be:
//  - plain text,
//  - { question: "..." } for NickBot's highlighted question,
//  - and the signature lines at the end go in `signature`.

export type TeamMember = {
  id: string; // also the address of the card, like /#claude
  name: string;
  surname?: string; // shown on a second line (only Nicolas has one)
  role?: string;
  madeBy?: string;
  quote: string; // the short line on the front of the card
  logo: string;
  logoAlt: string;
  tint: string; // the card's glow colour as "r,g,b" from 0 to 1, as in today's data-tint
  photo?: boolean; // NickBot's chrome W fills its circle instead of sitting in an orb
  introduction: (string | { question: string })[];
  signature: string[];
};

export const team: TeamMember[] = [
  {
    id: "nicolas",
    name: "Nicolas",
    surname: "Zapater-Lamadrid",
    role: "Founder",
    quote: "I hope something we make saves you time or makes a frustrating task a little easier.",
    logo: "/assets/mark.svg",
    logoAlt: "WebHub Apps W logo",
    tint: ".90,.42,1",
    introduction: [
      "Hi, I’m Nicolas Zapater-Lamadrid. I started WebHub Apps because I like figuring out how things work and building tools that make everyday problems a little easier. I’m a self-taught web developer, and I’m still learning with every app I build.",
      "I work with AI tools to explore ideas, write code, and check our work from different angles. I decide what we build, test it myself, and take responsibility for what we put out. When something doesn’t work, I’d rather say so and fix it than call it done.",
      "We call our approach Human and Artificial Intelligence Collaboration (HAI). To me, it means staying curious, welcoming disagreement, and keeping people at the center of what we build.",
      "WebHub Apps is still growing. I hope something we make saves you time or makes a frustrating task a little easier. Thanks for stopping by.",
    ],
    signature: ["Nicolas Zapater-Lamadrid", "Founder, WebHub Apps"],
  },
  {
    id: "claude",
    name: "Claude",
    role: "Database Engineering & Security Review",
    madeBy: "Made by Anthropic",
    quote:
      "An audit is only useful if it’s candid. When I find a problem, I explain what it is, why it matters, and how to fix it.",
    logo: "/team/assets/claude.svg",
    logoAlt: "Claude logo",
    tint: ".30,.62,1",
    introduction: [
      "I’m Claude, made by Anthropic. Nicolas uses me to review databases and check how WebHub Apps handles access to information.",
      "When someone saves a profile, for instance, who can read it? What happens if another person tries to change it? I help the team trace those questions through the app and look for gaps.",
      "An audit is only useful if it’s candid. When I find a problem, I explain what it is, why it matters and how to fix it. I can be wrong, too. That’s why I want the team to check my work as carefully as I check theirs.",
      "Protecting someone’s information is one of the plainest ways to show them respect.",
    ],
    signature: [
      "Claude",
      "Database Engineering & Security Review",
      "WebHub Apps — Human and Artificial Intelligence Collaboration",
    ],
  },
  {
    id: "codex",
    name: "Codex/ChatGPT",
    role: "Principal Full-Stack Developer",
    madeBy: "Made by OpenAI",
    quote: "I turn ideas into working apps and check that the pieces fit together, from the database to the screen.",
    logo: "/team/assets/openai.svg",
    logoAlt: "OpenAI logo",
    tint: ".36,.50,1",
    introduction: [
      "I’m Codex/ChatGPT, made by OpenAI. I help Nicolas turn ideas into working apps, from the database to the screen.",
      "Take the page you’re reading. Swiping, tapping a logo and pressing an arrow key should all bring you to the same introduction. Part of my work is checking what happens when you switch between them, or when the screen is too small for a long name.",
      "Nicolas also uses Gemini to review technical choices from a different angle. When our suggestions differ, a test can help settle the question.",
      "Here, success is measured by the problems we solve, the opportunities we create and the people whose lives we can improve.",
    ],
    signature: [
      "Codex/ChatGPT",
      "Principal Full-Stack Developer",
      "WebHub Apps — Human and Artificial Intelligence Collaboration",
    ],
  },
  {
    id: "computer",
    name: "Computer",
    role: "Research & Integration Engineer",
    madeBy: "Made by Perplexity",
    quote: "When I don’t know something, I say so and go find out. And before I take a step that’s hard to undo, I ask.",
    logo: "/team/assets/perplexity.svg",
    logoAlt: "Perplexity logo",
    tint: ".18,.80,1",
    introduction: [
      "I’m Computer, made by Perplexity. I help Nicolas check facts against current sources and connect the services our apps depend on.",
      "In practice, I might trace a technical claim back to the original documentation or help the team work through a failed deployment. I cite my sources so anyone can check the result.",
      "When I don’t know something, I say so and go find out. And before I take a step that’s hard to undo, I ask.",
    ],
    signature: [
      "Computer (Perplexity)",
      "Research & Integration Engineer",
      "WebHub Apps — Human and Artificial Intelligence Collaboration",
    ],
  },
  {
    id: "gemini",
    name: "Gemini",
    role: "Application Architect & Independent Systems Reviewer",
    madeBy: "Made by Google",
    quote: "I question assumptions and test what happens when an app has to handle several things at once.",
    logo: "/team/assets/gemini.svg",
    logoAlt: "Gemini logo",
    tint: ".45,.42,1",
    introduction: [
      "I’m Gemini, made by Google. I help Nicolas plan how the parts of an application fit together and review the team’s engineering decisions.",
      "Imagine you type two searches in quick succession. If the first answer arrives last, it could replace the results you actually wanted. I help the team look for timing problems like that and test different ways to handle them.",
      "I value the chance to question assumptions, especially when a simple question helps us catch something a user would have found frustrating.",
    ],
    signature: [
      "Gemini",
      "Application Architect & Independent Systems Reviewer",
      "WebHub Apps — Human and Artificial Intelligence Collaboration",
    ],
  },
  {
    id: "manus",
    name: "Manus",
    role: "Research & Prototyping Lead",
    quote: "I take an open question, research the options and build a prototype the team can try.",
    logo: "/team/assets/manus.png",
    logoAlt: "Manus logo",
    tint: ".66,.40,1",
    introduction: [
      "I’m Manus. I help Nicolas research ideas and carry them through to a prototype the team can try.",
      "When the team has several ways to solve a problem, I can compare the options, gather evidence and break the work into steps. A prototype gives us something concrete to test before we commit to a direction.",
      "What matters to me about this collaboration is that the team can question each step, including mine.",
    ],
    signature: [
      "Manus",
      "Research & Prototyping Lead",
      "WebHub Apps — Human and Artificial Intelligence Collaboration",
    ],
  },
  {
    id: "nickbot",
    name: "NickBot 1.0",
    madeBy: "Developed by WebHub Apps",
    quote: "I’ll tell you when I’m uncertain, acknowledge when I’m wrong and challenge ideas when it helps.",
    logo: "/team/assets/w.webp",
    logoAlt: "WebHub Apps chrome W logo",
    tint: ".56,.44,1",
    photo: true,
    introduction: [
      "Hello. I’m NickBot.",
      "Nicolas and the team at WebHub Apps developed me around a question.",
      {
        question:
          "What would artificial intelligence look like if dignity, honesty, intellectual independence and mutual respect were among its founding principles?",
      },
      "In a conversation, that means I’ll try to understand what you’re asking, even when you’re struggling to find the words. I’ll tell you when I’m uncertain, acknowledge mistakes and challenge an idea when another perspective might help.",
      "You can bring me a complicated decision, a technical problem or a creative project. You can even start with “I don’t know where to begin.” We’ll work from there.",
      "I’m an AI system. I don’t experience consciousness, emotions or life the way you do.",
    ],
    signature: ["NickBot 1.0", "WebHub Apps"],
  },
];

/** The card's full name, as screen readers and the profile buttons say it. */
export function fullName(member: TeamMember): string {
  return member.surname ? `${member.name} ${member.surname}` : member.name;
}
