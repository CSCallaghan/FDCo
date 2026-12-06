export const serviceSlugs = ["branding", "web", "print", "systems"] as const;

export type ServiceSlug = (typeof serviceSlugs)[number];

export type Service = {
  slug: ServiceSlug;
  index: string;
  name: string;
  summary: string;
  audience: string;
  timeline: string;
  handoff: string;
  includes: string[];
};

export const services: Service[] = [
  {
    slug: "branding",
    index: "01",
    name: "Branding & identity",
    summary:
      "A mark, a type pairing, and a short set of rules so the business looks like itself everywhere it shows up.",
    audience:
      "New companies, rebrands, and anyone whose logo no longer matches the work they actually do.",
    timeline: "Usually two to four weeks, after a single working session.",
    handoff:
      "You leave with files a printer or a developer can use, plus a one-page guide so the next person does not invent a second logo.",
    includes: [
      "A conversation about what you sell and who it is for",
      "A wordmark or symbol, and one simple lockup",
      "Color and type, chosen to work in print and on screen",
      "Profile, social, and favicon crops",
      "A one-page usage guide",
    ],
  },
  {
    slug: "web",
    index: "02",
    name: "Web & digital design",
    summary:
      "Sites that explain the offer quickly — structure, type, and a build that holds up on a phone.",
    audience:
      "Studios, shops, and service businesses that need a site a new customer can understand without a tour.",
    timeline: "A focused one-page site is often three to five weeks. Larger sites are scoped before design starts.",
    handoff:
      "A responsive site you can publish, with the type, color, and layout already decided — not a pile of mockups nobody can ship.",
    includes: [
      "Page structure written around the services you actually sell",
      "Desktop and phone layouts",
      "A clear path to inquire or book",
      "A build of the pages we design",
      "Basic guidance on how to change copy later",
    ],
  },
  {
    slug: "print",
    index: "03",
    name: "Print & packaging",
    summary:
      "Cards, brochures, menus, labels, and boxes that feel like the same company as the website.",
    audience:
      "Businesses that still hand something to a person — at a counter, a market, a meeting, or on a shelf.",
    timeline: "A card suite is often one to two weeks. Packaging depends on the dieline and the printer.",
    handoff:
      "Press-ready files, with bleeds and the printer’s specs. We do not run the press — we prepare work a shop can print.",
    includes: [
      "Business cards, letterhead, and envelopes",
      "Brochures, menus, flyers, and posters",
      "Labels and simple packaging",
      "Print-ready PDFs matched to a shop’s specs",
      "A short note on paper and color so the proof is not a surprise",
    ],
  },
  {
    slug: "systems",
    index: "04",
    name: "Visual systems",
    summary:
      "The repeatable pieces after the logo: social templates, decks, campaign layouts, and the small graphics that show up every week.",
    audience:
      "Teams that already have a name and now need the brand to survive more than one designer’s inbox.",
    timeline: "A starter kit is about two weeks. Ongoing work is scoped as a monthly block, not an open tab.",
    handoff:
      "Templates you can reuse, named and organized, so a post on Tuesday does not contradict the site on Wednesday.",
    includes: [
      "Social and story templates",
      "A simple presentation deck",
      "Campaign layouts for a launch or a season",
      "Graphic devices that belong to the brand, not a stock kit",
      "A folder structure someone else can follow",
    ],
  },
];

export function isServiceSlug(value: unknown): value is ServiceSlug {
  return typeof value === "string" && (serviceSlugs as readonly string[]).includes(value);
}

export function serviceBySlug(slug: ServiceSlug): Service {
  const found = services.find((service) => service.slug === slug);
  if (!found) return services[0];
  return found;
}

export const processSteps = [
  {
    index: "01",
    title: "Listen",
    body: "What you sell, who it is for, and where the current look is getting in the way.",
  },
  {
    index: "02",
    title: "Direct",
    body: "One visual route, not a stack of options. You should be able to recognize it in a sentence.",
  },
  {
    index: "03",
    title: "Make",
    body: "Identity, pages, or print — drawn and built to that route, revised once it is real.",
  },
  {
    index: "04",
    title: "Hand off",
    body: "Files, a short guide, and a clear note on what to do next time something needs designing.",
  },
];

export type StudyDiscipline = "Identity" | "Web" | "Print" | "Packaging";

export type Study = {
  slug: string;
  title: string;
  discipline: StudyDiscipline;
  service: ServiceSlug;
  image: string;
  alt: string;
  summary: string;
  approach: string;
};

export const studies: Study[] = [
  {
    slug: "field-mark",
    title: "Field mark",
    discipline: "Identity",
    service: "branding",
    image: "/images/study-identity.jpg",
    alt: "A cream brand board with a black square, a red circle, and blank color swatches.",
    summary: "An identity study for a small food business: one symbol, two colors, type that still works stamped on a bag.",
    approach:
      "The mark is a square and a circle — nothing that needs a special font to survive. Color stays at ink, paper, and one red, so a menu and a website cannot drift apart.",
  },
  {
    slug: "counter-site",
    title: "Counter site",
    discipline: "Web",
    service: "web",
    image: "/images/study-web.jpg",
    alt: "A laptop on a wood desk showing a cream layout with a black bar and a red block.",
    summary: "A one-page site study: the offer is the headline, the next step is one red action, and the phone layout is not an afterthought.",
    approach:
      "Most visitors decide before they scroll. The page leads with what the business does, then the proof, then a way to start. Decoration does not sit above the offer.",
  },
  {
    slug: "shelf-box",
    title: "Shelf box",
    discipline: "Packaging",
    service: "print",
    image: "/images/study-pack.jpg",
    alt: "A matte black box with a red stripe beside cream cards and a folded brochure.",
    summary: "A packaging study where the color is doing the work on the shelf before anyone reads a word.",
    approach:
      "Black board, one red band, cream cards. The system is strict on purpose — a shop can reprint it without inventing a new palette every season.",
  },
  {
    slug: "desk-set",
    title: "Desk set",
    discipline: "Print",
    service: "print",
    image: "/images/study-print.jpg",
    alt: "Cream stationery, a black envelope, a red seal, and a stack of cards on warm paper.",
    summary: "Cards, a letter sheet, and an envelope arranged as one company — not three templates from three years.",
    approach:
      "The suite shares margins, one mark, and the same paper color. Nothing on the card has to be explained by the letter.",
  },
];

export const disciplines: Array<"All" | StudyDiscipline> = [
  "All",
  "Identity",
  "Web",
  "Print",
  "Packaging",
];

export const projectShapes = [
  "A single piece — a logo, a card suite, or a one-page site",
  "A full identity",
  "Identity and a website",
  "Print or packaging",
  "Not sure yet",
] as const;
