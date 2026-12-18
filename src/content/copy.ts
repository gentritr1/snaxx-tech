// Lines the site builder wrote around the studio's own words (src/config.ts).
// They are drafts for the studio to approve or rewrite.

export const copy = {
  skip: "Skip to content",
  nav: {
    links: [
      { label: "Work", href: "/#work" },
      { label: "Studio", href: "/#studio" },
      { label: "Legal", href: "/legal" },
    ],
    contact: { label: "Contact", href: "/#contact" },
    menu: "Menu",
    close: "Close",
  },
  hero: {
    // "Everything we make, on one table." The break goes after the comma on wide screens.
    lines: ["Everything we make,", "on one table."],
    intro:
      "Snaxx Tech is a small software studio. Kiwii Menu for restaurants, LeakScan for app security, and four games: Arrows, Block Destroy, Geo Guesser and FJALË.",
    more: "See the work",
    tags: "The six products on the table",
    photoAlt:
      "A still life on magenta paper in hard sunlight: a laptop, a brass globe, a clear table stand, an espresso, white paper planes led by one blue plane, and wooden blocks and letter tiles.",
  },
  work: {
    heading: "The work",
    legal: "Privacy & terms",
    newTab: "(opens in a new tab)",
  },
  studio: {
    label: "How we work",
    heading: "We keep what we ship.",
    photoAlt: "Hands sketching phone-screen wireframes in a notebook on blue paper, beside pencils, sticky notes, a coffee and a phone.",
  },
  contact: {
    label: "Contact",
    heading: ["Have a question?", "Write to the studio."],
    button: "Email the studio",
    facts: [
      { label: "Replies", value: "Within two to three business days, from the people who make the products" },
      { label: "Help", value: "Every app and game has its own support page" },
    ],
    support: "Support pages",
  },
  footer: {
    tagline: "Snaxx Tech is a small, independent software studio making apps and games.",
    copyright: "© 2026 Snaxx Tech",
    columns: { products: "Products", studio: "Studio", legal: "Legal" },
    legalAll: "All legal documents",
    top: "Back to top",
  },
  notFound: {
    code: "404",
    heading: "Page not found.",
    body: "This page doesn't exist or has moved. The products and every legal document are one click away.",
    home: "Back to the home page",
    legal: "Legal documents",
  },
  legal: {
    eyebrow: "Legal and privacy",
    heading: "Every policy, in plain language.",
    intro: "Privacy policies, terms of service and support pages for every Snaxx Tech app and game.",
    onThisPage: "On this page",
    updated: "Last updated",
    back: "All legal documents",
    questions: "Questions about this document?",
  },
};
