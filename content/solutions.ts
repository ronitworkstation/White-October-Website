// The four solution families and their items, exactly as listed in the company profile (pages 5-8).
// Item lines are draft copy for Medhansh to approve. Images: see docs/asset-requests.md (slots S*, B*, I*).

// boldWords: how many leading words are set Bold (profile pairing "**Premium** Gift Hampers"). Default 1.
export type SolutionItem = { name: string; line: string; image?: string; boldWords?: number };
export type Solution = {
  slug: string;
  titleBold: string;
  titleRest: string;
  short: string;
  summary: string;
  /** Wide main photo (2048x768) filling the home stacking card */
  cover: string;
  items: SolutionItem[];
};

export const solutions: Solution[] = [
  {
    slug: "brand-experience",
    cover: "/images/solutions/2026/main-brand-experience.webp",
    titleBold: "Brand",
    titleRest: "Experience",
    short: "Hampers, executive gifts, welcome kits and branded merchandise.",
    summary: "Gifts curated around your brand and the people receiving them, from first-day welcome kits to year-end hampers.",
    items: [
      { name: "Premium Gift Hampers", line: "Curated hampers for clients, partners and festive moments.", image: "/images/solutions/2026/premium-gift-hampers.webp" },
      { name: "Executive Gifts", line: "Gifts for leadership, clients and milestones.", image: "/images/solutions/2026/executive-gifts.webp" },
      { name: "Welcome Kits", line: "First-day kits that make new joiners feel expected.", image: "/images/solutions/2026/welcome-kits.webp" },
      { name: "Lifestyle & Utility Products", boldWords: 3, line: "Bottles, bags, desk sets and everyday pieces people keep using.", image: "/images/solutions/2026/lifestyle-utility-products.webp" },
      { name: "Branded Merchandise", line: "Apparel and merch with your brand on it.", image: "/images/solutions/2026/branded-merchandise.webp" },
      { name: "Office Branding", line: "Your branding across the workspace.", image: "/images/solutions/2026/office-branding.webp" },
    ],
  },
  {
    slug: "recognition",
    cover: "/images/solutions/2026/main-recognition.webp",
    titleBold: "Recognition",
    titleRest: "Solutions",
    short: "Awards, trophies, medals, plaques and name badges.",
    summary: "Recognition pieces designed for the moment someone's work is seen.",
    items: [
      { name: "Awards", line: "Custom awards designed around your brand and the occasion.", image: "/images/solutions/2026/awards.webp" },
      { name: "Trophies", line: "Trophies for annual days, sports meets and milestones.", image: "/images/solutions/2026/trophies.webp" },
      { name: "Medals", line: "Medals for events, runs and achievements.", image: "/images/solutions/2026/medals.webp" },
      { name: "Plaques", line: "Plaques that mark long service and big wins.", image: "/images/solutions/2026/plaques.webp" },
      { name: "Name Badges", line: "Badges for teams, events and front desks.", image: "/images/solutions/2026/name-badges.webp" },
    ],
  },
  {
    slug: "event-branding",
    cover: "/images/solutions/2026/main-event-branding.webp",
    titleBold: "Event &",
    titleRest: "Branding",
    short: "ID cards, lanyards, banners, standees and conference kits.",
    summary: "Everything an event needs to look like one brand, printed and customised in-house.",
    items: [
      { name: "ID Cards", boldWords: 2, line: "Printed ID cards for teams, visitors and events.", image: "/images/solutions/2026/id-cards.webp" },
      { name: "Lanyards", line: "Branded lanyards to match your cards and colours.", image: "/images/solutions/2026/lanyards.webp" },
      { name: "Banners", line: "Banners for stages, entrances and storefronts.", image: "/images/solutions/2026/banners.webp" },
      { name: "Standees", line: "Standees that guide and welcome people.", image: "/images/solutions/2026/standees.webp" },
      { name: "Event Branding", line: "Stage, venue and backdrop branding.", image: "/images/solutions/2026/event-branding.webp" },
      { name: "Conference Kits", line: "Kits handed to every attendee at the door.", image: "/images/solutions/2026/conference-kits.webp" },
    ],
  },
  {
    slug: "build-for-you",
    cover: "/images/solutions/2026/main-build-for-you.webp",
    titleBold: "Built",
    titleRest: "For You",
    short: "Personalised merch, swag boxes, custom packaging and festive kits.",
    summary: "When nothing off the shelf fits, we build it: the product, the box and the way it opens.",
    items: [
      { name: "Personalised Merchandise", line: "Merchandise made around a name, a team or a story.", image: "/images/solutions/2026/personalised-merchandise.webp" },
      { name: "Swag Boxes", line: "Boxes for launches, communities and campaigns.", image: "/images/solutions/2026/swag-boxes.webp" },
      { name: "Custom Packaging", line: "Packaging designed for the moment it's opened.", image: "/images/solutions/2026/custom-packaging.webp" },
      { name: "Festive Kits", line: "Kits for Diwali, New Year and the occasions you celebrate.", image: "/images/solutions/2026/festive-kits.webp" },
      { name: "Occasional Kits", line: "Kits built for one-off occasions.", image: "/images/solutions/2026/occasional-kits.webp" },
    ],
  },
];
