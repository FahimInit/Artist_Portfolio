export interface ClientGroup {
  category: string;
  clients: string[];
}

export interface CommissionStep {
  step: "01" | "02" | "03" | "04";
  title: string;
  description: string;
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

export interface ArtistProfile {
  name: string;
  role: string;
  availability: string;
  heroHeadline: string;
  heroPositioning: string;
  email: string;
  location: string;
  timezone: string;
  responseWindow: string;
  representation: string;
  primaryMediums: string;
  portrait: {
    src: string;
    width: number;
    height: number;
    alt: string;
  };
  aboutHeadline: string;
  bio: string[];
  clientGroups: ClientGroup[];
  commissionProcess: CommissionStep[];
  licensingNote: string;
  socials: SocialLink[];
}

export const artistData: ArtistProfile = {
  name: "Elena Vance",
  role: "Commercial 2D Illustrator",
  availability: "Booking Q1/Q2 2027 Commissions",
  heroHeadline:
    "Narrative 2D illustration for publishing, editorial & tactile brands.",
  heroPositioning:
    "Independent commercial illustrator crafting warm, character-led worlds for magazine features, book jackets, and artisanal packaging.",
  email: "hello@elenavance.art",
  location: "Portland, Oregon",
  timezone: "Pacific Time (UTC−8 / PDT)",
  responseWindow: "Within 1–2 business days",
  representation: "Direct Studio & Licensing",
  primaryMediums: "Ink, Gouache & Digital Press",
  portrait: {
    src: "/artwork/elena-vance-portrait.jpg",
    width: 1200,
    height: 1500,
    alt: "Illustrated studio portrait of Elena Vance painting botanical studies at her wooden drafting table",
  },
  aboutHeadline:
    "Drawing tactile, human stories built for print and commercial longevity.",
  bio: [
    "Over the past eight years, Elena Vance has partnered with editorial art directors, literary imprints, and independent consumer brands to build illustration systems that feel handmade yet engineered for commercial print.",
    "Working from her daylight studio in Portland, she pairs traditional dip-pen linework and gouache pigment studies with layered high-resolution digital preparation—delivering calibrated CMYK separations, wraparound book covers, and modular spot illustrations.",
    "Her work focuses on quiet narrative detail: sunlit kitchens, coastal architecture, botanical borders, and expressive character casts designed to invite a second glance from readers and customers alike.",
  ],
  clientGroups: [
    {
      category: "Editorial & Periodicals",
      clients: [
        "Condé Nast Traveler",
        "Monocle Magazine",
        "The Atlantic",
        "Bon Appétit",
        "Cereal Magazine",
      ],
    },
    {
      category: "Publishing Imprints",
      clients: [
        "Chronicle Books",
        "Faber & Faber",
        "Penguin Vintage Classics",
        "Hearthside Press",
        "Tin House Books",
      ],
    },
    {
      category: "Brand & Packaging",
      clients: [
        "Linden & Lore Botanicals",
        "Stumptown Roasters",
        "Aesop Seasonal Editions",
        "Kinfolk Press",
        "Bramble & Fig Apothecary",
      ],
    },
  ],
  commissionProcess: [
    {
      step: "01",
      title: "Brief & Scope",
      description:
        "Confirm deliverables, trim dimensions, usage territory and duration, milestone dates, and flat project fee before drawing begins.",
    },
    {
      step: "02",
      title: "Rough Sketches",
      description:
        "Deliver 2–3 graphite thumbnail compositions exploring silhouette, focal hierarchy, and typography clearance for art director sign-off.",
    },
    {
      step: "03",
      title: "Color & Refinement",
      description:
        "Establish the gouache palette script, followed by full-resolution ink linework, texture rendering, and one consolidated revision pass.",
    },
    {
      step: "04",
      title: "Final Print/Digital Delivery",
      description:
        "Provide press-ready layered TIFF/PSD masters in calibrated CMYK or sRGB profiles alongside pre-cropped web and social variants.",
    },
  ],
  licensingNote:
    "Commercial fees are structured transparently around illustration scope plus usage rights—for example, 1-year North American print editorial, 3-year regional book jacket distribution, or 5-year global packaging runs. License extensions and full copyright buyouts are quoted clearly upfront; Elena Vance retains non-exclusive portfolio and archive display rights.",
  socials: [
    {
      label: "ArtStation",
      href: "https://www.artstation.com",
      handle: "artstation.com/elenavance",
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com",
      handle: "@elenavance.art",
    },
    {
      label: "Behance",
      href: "https://www.behance.net",
      handle: "behance.net/elenavance",
    },
  ],
};
