// Site facts: products, studio, contact. Pure data (no React, no DOM) so the
// prerender step and the pages read the same words. Lines the site builder
// wrote around these facts live in src/content/copy.ts.

export const STUDIO_EMAIL = "techsnaxx@gmail.com";

export const siteConfig = {
  language: "en",
  title: "Snaxx Tech — a small software studio for apps and games",
  description:
    "Snaxx Tech is a small software studio. We make Kiwii Menu for restaurants, LeakScan for app security, and the games Arrows, Block Destroy, Geo Guesser World 3D! and FJALË.",
};

export type ProductId = "kiwii" | "leakscan" | "arrows" | "block-destroy" | "geo-guesser" | "fjale";

export interface Product {
  id: ProductId;
  name: string;
  /** What it is and where it runs, as a short label. */
  kind: string;
  /** The one-line promise under the name. */
  line: string;
  /** Plain facts, label and value, from the studio's own descriptions. */
  facts: { label: string; value: string }[];
  /** An image from the approved export (public/images/p/images.json). */
  image: { name: string; alt: string };
  href?: string;
  action?: string;
  /** Shown instead of an action when the product has no public link yet. */
  status?: string;
  /** Slug in src/legal/content.ts, when the product publishes legal documents here. */
  legalSlug?: string;
}

export const products: Product[] = [
  {
    id: "kiwii",
    name: "Kiwii Menu",
    kind: "QR menus · Web",
    line: "Your menu, on every table. Orders and bookings, straight from it.",
    facts: [
      { label: "For", value: "Cafés, restaurants, bars, hotels and spas" },
      { label: "Guests", value: "Scan the code on the table. No app to install" },
      { label: "Cost", value: "Free to explore, no commission on orders" },
    ],
    image: { name: "product-kiwii", alt: "A Kiwii Menu page on a phone: Café Mirela's coffee menu with prices, dietary tags and category tabs." },
    href: "https://kiwiimenu.app",
    action: "Visit Kiwii Menu",
  },
  {
    id: "leakscan",
    name: "LeakScan",
    kind: "App security · Web",
    line: "Is your AI-built app leaking data?",
    facts: [
      { label: "For", value: "Apps built with Lovable, Bolt, Replit, Base44 and v0" },
      { label: "Free", value: "Four checks that show what a stranger can see" },
      { label: "$15", value: "A full scan of database rules and code, with fix prompts" },
    ],
    image: { name: "product-leakscan", alt: "LeakScan's sample report: a health score of 49 out of 100, seven checks, and three findings to fix first." },
    href: "https://www.leakscan.dev",
    action: "Run a free check",
  },
  {
    id: "arrows",
    name: "Arrows",
    kind: "Puzzle game · Android",
    line: "A picture drawn out of arrows. Clear the whole picture.",
    facts: [
      { label: "Play", value: "Tap an arrow whose lane is clear to send it off the board" },
      { label: "Pace", value: "No timer, no rush" },
      { label: "Status", value: "Coming to Android" },
    ],
    image: { name: "product-arrows", alt: "Arrows artwork: a swarm of small sketched arrows sweeping into one big blue arrow." },
    status: "Coming to Android",
    legalSlug: "arrows",
  },
  {
    id: "block-destroy",
    name: "Block Destroy",
    kind: "Puzzle game · Android",
    line: "Place a piece, clear a line, take your time.",
    facts: [
      { label: "Play", value: "A quiet block puzzle with no timer" },
      { label: "Offline", value: "No signal and no account needed" },
      { label: "Status", value: "Coming to Android" },
    ],
    image: { name: "product-block-destroy", alt: "Block Destroy artwork: wooden rails of beads, one row glowing orange as it clears." },
    status: "Coming to Android",
    legalSlug: "block-destroy",
  },
  {
    id: "geo-guesser",
    name: "Geo Guesser World 3D!",
    kind: "Geography game · Android",
    line: "Dropped anywhere on Earth in 3D.",
    facts: [
      { label: "Play", value: "Look around and read the clues" },
      { label: "Goal", value: "Pin where you think you are" },
      { label: "Status", value: "Live on Android" },
    ],
    image: { name: "product-geo-guesser", alt: "Geo Guesser World 3D! artwork: a sketched globe with a dashed route ending at a green map pin." },
    href: "https://play.google.com/store/apps/details?id=com.snaxxtech.geoguesser&hl=en",
    action: "Get it on Google Play",
    legalSlug: "geo-guesser-world-3d",
  },
  {
    id: "fjale",
    name: "FJALË",
    kind: "Word game · Web",
    line: "One word a day. Five letters, six tries.",
    facts: [
      { label: "For", value: "The Albanian language and the people who love it" },
      { label: "Daily", value: "One new word every day" },
      { label: "Status", value: "Live on the web" },
    ],
    image: { name: "product-fjale", alt: "FJALË artwork: letter tiles spelling FJALË, with the line Pesë shkronja. Të 36-at vlejnë." },
    href: "https://xn--fjal-opa.com",
    action: "Play today's word",
  },
];

export const principles = [
  {
    title: "Privacy by default",
    body: "No accounts unless the product needs them, progress on your device, ads clearly disclosed, policies written in plain language.",
  },
  {
    title: "Support that answers",
    body: "Real people reply within two to three business days, and we keep maintaining products long after launch.",
  },
  {
    title: "Built, then used",
    body: "Before a feature ships, we build a rough version and use it ourselves for a while. If it is not good to use, it does not ship.",
  },
];

export const studio = {
  about:
    "We are a small, independent team. The people who design a product also build it, ship it and answer its support email years later.",
};
