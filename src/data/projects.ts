export const PROJECT_CATEGORIES = [
  "All",
  "Editorial",
  "Character Design",
  "Book & Packaging",
  "Personal Studies",
] as const;

export type ProjectFilterCategory = (typeof PROJECT_CATEGORIES)[number];
export type ProjectCategory = Exclude<ProjectFilterCategory, "All">;

export interface ProcessStage {
  step: "01" | "02" | "03";
  title: string;
  description: string;
  image: string;
  width: number;
  height: number;
  alt: string;
}

export interface DetailCrop {
  label: string;
  caption: string;
  image: string;
  width: number;
  height: number;
  alt: string;
}

export interface PigmentSwatch {
  name: string;
  hex: string;
}

export interface Project {
  slug: string;
  plateNumber: string;
  folioPages: string;
  editionStamp: string;
  curatorNote: string;
  palette: PigmentSwatch[];
  title: string;
  category: ProjectCategory;
  year: string;
  featured: boolean;
  client: string;
  role: string;
  deliverables: string[];
  tools: string[];
  heroImage: string;
  width: number;
  height: number;
  alt: string;
  summary: string;
  creativeBrief: string[];
  process: [ProcessStage, ProcessStage, ProcessStage];
  detailCrops: [DetailCrop, DetailCrop];
}

export const projectsData: Project[] = [
  {
    slug: "the-salt-and-signal-coast",
    plateNumber: "01",
    folioPages: "pp. 04 — 05",
    editionStamp: "Print Run · Uncoated Cotton Stock",
    curatorNote:
      "Held the upper third intentionally calm so newsstand masthead type breathes beside the signal lantern.",
    palette: [
      { name: "Signal Terracotta", hex: "#B55D43" },
      { name: "Atlantic Slate", hex: "#66889E" },
      { name: "Cliff Ochre", hex: "#CFA676" },
      { name: "Seagrass Sage", hex: "#5F7052" },
    ],
    title: "The Salt & Signal Coast",
    category: "Editorial",
    year: "2026",
    featured: true,
    client: "Condé Nast Traveler",
    role: "Lead Feature Illustrator",
    deliverables: [
      "Full-page opener (9 × 12 in)",
      "2 spot vignettes",
      "Digital edition crop",
    ],
    tools: ["Procreate", "Custom Gouache Brushes", "Adobe Photoshop CMYK"],
    heroImage: "/artwork/salt-and-signal-coast.jpg",
    width: 1200,
    height: 1600,
    alt: "Gouache editorial illustration of a terracotta-striped coastal lighthouse overlooking ocean cliffs and wild sea blooms",
    summary:
      "Full-page print opener for a long-form maritime essay tracing historic Atlantic signal stations and coastal footpaths.",
    creativeBrief: [
      "Commissioned as the visual anchor for a 4,200-word travel dispatch on heritage lighthouses along the North Atlantic shelf. The art director requested a vertical composition that carried crisp upper sky breathing room for serif drop-display typography without losing narrative warmth.",
      "To balance architectural clarity with coastal atmosphere, the terracotta-banded tower sits high on sunlit granite ledges while wind-bent sea grass and wildflowers anchor the foreground plane, guiding the reader's eye toward distant sails on the horizon.",
    ],
    process: [
      {
        step: "01",
        title: "Thumbnail & Rough Sketch",
        description:
          "Established cliff elevation, sightlines, and upper-right negative space in graphite thumbnails to leave unobstructed breathing room for magazine masthead type.",
        image: "/artwork/salt-and-signal-coast-sketch.jpg",
        width: 1200,
        height: 1600,
        alt: "Graphite thumbnail composition sketches and botanical line studies in an open studio sketchbook",
      },
      {
        step: "02",
        title: "Color Script & Mood",
        description:
          "Tested sun-washed coastal ochre against slate sea tones and a restrained burnt terracotta accent so the tower reads immediately at newsstand scale.",
        image: "/artwork/salt-and-signal-coast-color.jpg",
        width: 1200,
        height: 1600,
        alt: "Hand-painted gouache color script thumbnails and pigment swatch bands on deckle-edge paper",
      },
      {
        step: "03",
        title: "Final Commercial Piece",
        description:
          "Rendered at 600 DPI with layered mineral paper tooth and press-calibrated CMYK separations ready for uncoated editorial stock.",
        image: "/artwork/salt-and-signal-coast.jpg",
        width: 1200,
        height: 1600,
        alt: "Final illustration of the coastal lighthouse overlooking rocky cliffs and breaking surf",
      },
    ],
    detailCrops: [
      {
        label: "Detail 01 · Lantern House & Sky",
        caption:
          "Crisp ironwork ink linework contrasted against dry-brushed cloud strata and warm terracotta masonry.",
        image: "/artwork/salt-and-signal-coast-detail-1.jpg",
        width: 800,
        height: 800,
        alt: "Close-up crop of the lighthouse lantern glass, gallery railing, and layered cloud brushwork",
      },
      {
        label: "Detail 02 · Coastal Flora & Surf",
        caption:
          "Opaque gouache wildflower dabs layered over textured cliff shadow and foaming Atlantic tide lines.",
        image: "/artwork/salt-and-signal-coast-detail-2.jpg",
        width: 800,
        height: 800,
        alt: "Close-up crop of coastal wildflowers, windblown grasses, and ocean foam brushwork",
      },
    ],
  },
  {
    slug: "october-on-line-28",
    plateNumber: "02",
    folioPages: "pp. 06 — 07",
    editionStamp: "Mobility Issue · Spread Plate",
    curatorNote:
      "Two-point streetcar rails pull the eye cleanly across the center magazine gutter without losing café intimacy.",
    palette: [
      { name: "Tram Terracotta", hex: "#B36847" },
      { name: "Ginkgo Amber", hex: "#DFB45B" },
      { name: "Cobble Slate", hex: "#787D82" },
      { name: "Facade Cream", hex: "#E9DEC9" },
    ],
    title: "October on Line 28",
    category: "Editorial",
    year: "2026",
    featured: true,
    client: "Monocle Magazine",
    role: "Editorial Illustrator",
    deliverables: [
      "Double-page spread illustration",
      "Pull-quote spot frame",
      "CMYK press master",
    ],
    tools: ["Graphite Underdrawing", "Procreate", "Photoshop Print Prep"],
    heroImage: "/artwork/october-on-line-28.jpg",
    width: 1600,
    height: 1200,
    alt: "Editorial cityscape illustration of a vintage terracotta streetcar gliding beneath autumn ginkgo trees and sidewalk cafés",
    summary:
      "Autumn transit feature capturing the quiet morning rhythm of historic streetcar corridors and neighborhood cafés.",
    creativeBrief: [
      "Created for Monocle's annual Cities & Mobility issue, accompanying a profile on walkable European tram districts that resisted car-centric redevelopment.",
      "The scene uses two-point perspective converging along steel cobble tracks, framed by canopy ginkgo foliage in amber gold and warm terracotta streetcar paneling that ties directly into the publication's tactile print palette.",
    ],
    process: [
      {
        step: "01",
        title: "Thumbnail & Rough Sketch",
        description:
          "Blocked architectural street facades, overhead catenary wires, and streetcar proportions in clean contour line to keep the center gutter uncluttered.",
        image: "/artwork/october-on-line-28-sketch.jpg",
        width: 1600,
        height: 1200,
        alt: "Pencil composition thumbnails and architectural framing studies in open sketchbook",
      },
      {
        step: "02",
        title: "Color Script & Mood",
        description:
          "Paired crisp morning daylight washes with golden ginkgo canopy clusters and muted mineral stone shadows.",
        image: "/artwork/october-on-line-28-color.jpg",
        width: 1600,
        height: 1200,
        alt: "Gouache tonal studies and autumn ochre, terracotta, and sage swatch palette",
      },
      {
        step: "03",
        title: "Final Commercial Piece",
        description:
          "Completed with subtle ink cross-hatching across window mullions, café wicker chairs, and fallen ginkgo leaves on wet granite cobbles.",
        image: "/artwork/october-on-line-28.jpg",
        width: 1600,
        height: 1200,
        alt: "Final cityscape illustration of the vintage tram and golden autumn street",
      },
    ],
    detailCrops: [
      {
        label: "Detail 01 · Streetcar & Ginkgo Canopy",
        caption:
          "Hand-inked coach paneling and overhead pantograph geometry nestled beneath translucent autumn leaf washes.",
        image: "/artwork/october-on-line-28-detail-1.jpg",
        width: 800,
        height: 800,
        alt: "Close-up crop of the terracotta streetcar cab and golden ginkgo leaves",
      },
      {
        label: "Detail 02 · Sidewalk Café & Awning",
        caption:
          "Striped canvas awning shadows and early-morning café patrons rendered in warm sepia linework.",
        image: "/artwork/october-on-line-28-detail-2.jpg",
        width: 800,
        height: 800,
        alt: "Close-up crop of sidewalk bistro chairs, lamp post, and striped awning",
      },
    ],
  },
  {
    slug: "rowan-the-field-botanist",
    plateNumber: "03",
    folioPages: "pp. 08 — 09",
    editionStamp: "Character Folio · Lead Cast",
    curatorNote:
      "Every garment fold and satchel pocket was drawn around physical field utility rather than generic fantasy tropes.",
    palette: [
      { name: "Parka Sage", hex: "#7E8E76" },
      { name: "Field Mustard", hex: "#C89D5C" },
      { name: "Satchel Umber", hex: "#8B6244" },
      { name: "Corduroy Rust", hex: "#9B5A44" },
    ],
    title: "Rowan, The Field Botanist",
    category: "Character Design",
    year: "2026",
    featured: true,
    client: "Chronicle Books",
    role: "Lead Character Designer",
    deliverables: [
      "Protagonist character sheet",
      "Prop & wardrobe callouts",
      "Cover focal figure",
    ],
    tools: ["Dip-Pen Line Brush", "Gouache Texture Pack", "Photoshop"],
    heroImage: "/artwork/rowan-field-botanist.jpg",
    width: 1200,
    height: 1600,
    alt: "Full-body character design of Rowan, a bespectacled young botanist in a sage field parka holding a fern sprig and magnifying glass",
    summary:
      "Protagonist character design and costume study for an illustrated middle-grade field journal and botanical mystery.",
    creativeBrief: [
      "Chronicle Books commissioned a grounded, relatable protagonist for an illustrated natural-history series aimed at curious young readers. Rather than exaggerated cartoon proportions, the editorial team wanted storybook sincerity and tactile wardrobe storytelling.",
      "Every garment layer was designed around utility: an oversized sage canvas parka with toggle fasteners, ribbed ochre knitwear, weathered leather specimen satchel, and round brass spectacles suited for close botanical inspection.",
    ],
    process: [
      {
        step: "01",
        title: "Thumbnail & Rough Sketch",
        description:
          "Explored silhouette readability, satchel weight balance, and natural hand gesture holding a freshly clipped woodland fern.",
        image: "/artwork/rowan-field-botanist-sketch.jpg",
        width: 1200,
        height: 1600,
        alt: "Graphite figure thumbnails and botanical specimen sketches in studio notebook",
      },
      {
        step: "02",
        title: "Color Script & Mood",
        description:
          "Selected a calm woodland wardrobe palette—sage canvas, mustard wool, umber corduroy, and warm saddle leather—against clean cream paper.",
        image: "/artwork/rowan-field-botanist-color.jpg",
        width: 1200,
        height: 1600,
        alt: "Muted sage, ochre, and warm brown gouache color swatch study sheet",
      },
      {
        step: "03",
        title: "Final Commercial Piece",
        description:
          "Delivered as an isolated, layered character plate on archival paper ground for seamless placement across book jackets and interior chapter openers.",
        image: "/artwork/rowan-field-botanist.jpg",
        width: 1200,
        height: 1600,
        alt: "Final full-body character illustration of Rowan the field botanist",
      },
    ],
    detailCrops: [
      {
        label: "Detail 01 · Expression & Specimen Glass",
        caption:
          "Gentle charcoal-ink facial linework, brass wire frames, and delicate botanical leaf veining.",
        image: "/artwork/rowan-field-botanist-detail-1.jpg",
        width: 800,
        height: 800,
        alt: "Close-up crop of Rowan's smiling face, glasses, magnifying lens, and fern sprig",
      },
      {
        label: "Detail 02 · Field Satchel & Props",
        caption:
          "Worn leather strap stitching, packed field notebooks, glass specimen vial, and corduroy fabric texture.",
        image: "/artwork/rowan-field-botanist-detail-2.jpg",
        width: 800,
        height: 800,
        alt: "Close-up crop of the leather messenger satchel stuffed with notebooks and pressed leaves",
      },
    ],
  },
  {
    slug: "morning-at-levain-house",
    plateNumber: "04",
    folioPages: "pp. 10 — 11",
    editionStamp: "Culinary Memoir · Keyframe",
    curatorNote:
      "Built a triangular sightline from the baker's gaze to the steaming stoneware cup and the waiting dachshund.",
    palette: [
      { name: "Sourdough Crust", hex: "#B97A45" },
      { name: "Apron Slate", hex: "#657875" },
      { name: "Tile Terracotta", hex: "#B96F56" },
      { name: "Flour Cream", hex: "#EFE6D5" },
    ],
    title: "Morning at Levain House",
    category: "Character Design",
    year: "2025",
    featured: true,
    client: "Hearthside Press",
    role: "Character & Environment Illustrator",
    deliverables: [
      "Chapter opener keyframe",
      "2 character interaction studies",
      "Print recipe book plates",
    ],
    tools: ["Procreate", "Traditional Pencil Grain", "Adobe Photoshop"],
    heroImage: "/artwork/morning-at-levain-house.jpg",
    width: 1600,
    height: 1200,
    alt: "Warm storybook interior illustration of an artisan baker setting scored sourdough loaves on a wooden counter beside an expectant dachshund",
    summary:
      "Character-driven bakery narrative plate illustrating warmth, craft routine, and quiet morning companionship.",
    creativeBrief: [
      "Developed for Hearthside Press's illustrated culinary memoir celebrating neighborhood sourdough bakers. The brief called for an inviting character moment that felt lived-in and unhurried rather than staged.",
      "Morning sunlight pours through timber corner casements onto flour-dusted oak counters, pairing the baker's focused posture with the small dachshund waiting patiently on terracotta kitchen tiles.",
    ],
    process: [
      {
        step: "01",
        title: "Thumbnail & Rough Sketch",
        description:
          "Mapped the corner window perspective, counter diagonal, and eye-line triangle linking the baker, steaming mug, and dachshund.",
        image: "/artwork/morning-at-levain-house-sketch.jpg",
        width: 1600,
        height: 1200,
        alt: "Pencil composition thumbnails and kitchen layout line studies",
      },
      {
        step: "02",
        title: "Color Script & Mood",
        description:
          "Balanced toasted crust golds and warm cedar woodwork with slate-sage cabinetry and terracotta floor tiles.",
        image: "/artwork/morning-at-levain-house-color.jpg",
        width: 1600,
        height: 1200,
        alt: "Warm bakery gouache color script and earthy palette swatches",
      },
      {
        step: "03",
        title: "Final Commercial Piece",
        description:
          "Finished with soft dry-pastel highlight bloom across the window panes and crisp sepia ink contours throughout the bakehouse props.",
        image: "/artwork/morning-at-levain-house.jpg",
        width: 1600,
        height: 1200,
        alt: "Final bakery character and interior scene illustration",
      },
    ],
    detailCrops: [
      {
        label: "Detail 01 · Scored Sourdough & Steam",
        caption:
          "Flour-dusted crust scoring and gentle translucent steam wisps rising above hand-thrown ceramic stoneware.",
        image: "/artwork/morning-at-levain-house-detail-1.jpg",
        width: 800,
        height: 800,
        alt: "Close-up crop of the baker's hands placing scored sourdough bread beside a steaming coffee mug",
      },
      {
        label: "Detail 02 · Bakehouse Companion",
        caption:
          "Expressive character silhouette and warm terracotta tile perspective anchoring the lower right corner.",
        image: "/artwork/morning-at-levain-house-detail-2.jpg",
        width: 800,
        height: 800,
        alt: "Close-up crop of the dachshund sitting on terracotta kitchen tiles looking up toward the counter",
      },
    ],
  },
  {
    slug: "fig-and-sleeping-fox",
    plateNumber: "05",
    folioPages: "pp. 12 — 13",
    editionStamp: "Botanical Carton · 6-Ink Gouache",
    curatorNote:
      "Each botanical sprig sits on an isolated ink plate so secondary jar seals lift cleanly without redrawing.",
    palette: [
      { name: "Fox Russet", hex: "#BD5B38" },
      { name: "Orchard Olive", hex: "#55694E" },
      { name: "Damson Berry", hex: "#47586E" },
      { name: "Split Fig", hex: "#9E413B" },
    ],
    title: "Fig & Sleeping Fox",
    category: "Book & Packaging",
    year: "2025",
    featured: true,
    client: "Linden & Lore Botanicals",
    role: "Packaging & Surface Illustrator",
    deliverables: [
      "Limited-edition gift box wrap",
      "Tin apothecary label",
      "Botanical spot elements",
    ],
    tools: ["Hand-Inked Linework", "Matte Gouache", "Pantone Spot Separations"],
    heroImage: "/artwork/fig-and-sleeping-fox.jpg",
    width: 1200,
    height: 1600,
    alt: "Botanical packaging illustration of a curled sleeping red fox framed by split figs, olive branches, and wild chamomile",
    summary:
      "Heirloom apothecary packaging artwork weaving woodland wildlife with Mediterranean orchard botanicals.",
    creativeBrief: [
      "Linden & Lore Botanicals sought an heirloom illustrated wrap for their autumn fig-and-chamomile balm collection. The artwork needed to hold strong shelf presence on textured uncoated carton stock while allowing individual botanical sprigs to lift cleanly onto secondary jar seals.",
      "Inspired by vintage herbalist folios, the sleeping fox rests calmly at the base of a balanced tapestry of halved figs, dusky blue olives, and trailing chamomile blossoms.",
    ],
    process: [
      {
        step: "01",
        title: "Thumbnail & Rough Sketch",
        description:
          "Built a rhythmic botanical border system in graphite, checking spacing and die-cut fold margins for wraparound carton production.",
        image: "/artwork/fig-and-sleeping-fox-sketch.jpg",
        width: 1200,
        height: 1600,
        alt: "Botanical leaf and wildlife graphite sketches in open studio sketchbook",
      },
      {
        step: "02",
        title: "Color Script & Mood",
        description:
          "Calibrated a six-ink matte gouache palette—terracotta rust, dusty olive, fig wine, indigo berry, and warm parchment.",
        image: "/artwork/fig-and-sleeping-fox-color.jpg",
        width: 1200,
        height: 1600,
        alt: "Gouache botanical study and restrained natural pigment swatches",
      },
      {
        step: "03",
        title: "Final Commercial Piece",
        description:
          "Separated into organized botanical and figure layers so the client's print house could apply blind debossing over the fox silhouette and fig stems.",
        image: "/artwork/fig-and-sleeping-fox.jpg",
        width: 1200,
        height: 1600,
        alt: "Final botanical and sleeping fox packaging illustration",
      },
    ],
    detailCrops: [
      {
        label: "Detail 01 · Fur Texture & Chamomile",
        caption:
          "Layered directional gouache strokes giving tactile warmth to the curled brush tail and wildflower petals.",
        image: "/artwork/fig-and-sleeping-fox-detail-1.jpg",
        width: 800,
        height: 800,
        alt: "Close-up crop of the sleeping red fox surrounded by chamomile flowers",
      },
      {
        label: "Detail 02 · Split Fig & Olive Foliage",
        caption:
          "Crisp botanical cross-section detailing seed stippling, leaf veins, and muted archival ink contours.",
        image: "/artwork/fig-and-sleeping-fox-detail-2.jpg",
        width: 800,
        height: 800,
        alt: "Close-up crop of split crimson fig interior, lobed fig leaf, and olive sprig",
      },
    ],
  },
  {
    slug: "dusk-in-the-glasshouse",
    plateNumber: "06",
    folioPages: "pp. 14 — 15",
    editionStamp: "Studio Edition · 310gsm Rag",
    curatorNote:
      "A dusk lighting key study pitting warm amber rice-paper lanterns against slate-violet rooftop shadows.",
    palette: [
      { name: "Lantern Amber", hex: "#E4B96E" },
      { name: "Twilight Roof", hex: "#687387" },
      { name: "Terracotta Pot", hex: "#A96248" },
      { name: "Fern Canopy", hex: "#5F7854" },
    ],
    title: "Dusk in the Glasshouse",
    category: "Personal Studies",
    year: "2025",
    featured: true,
    client: "Personal Studio Archive",
    role: "Illustrator & Lighting Study",
    deliverables: [
      "Archival square print (14 × 14 in)",
      "Lighting key exploration",
      "Portfolio plate",
    ],
    tools: ["Ink Fineliner", "Digital Gouache Wash", "Paper Grain Overlay"],
    heroImage: "/artwork/dusk-in-the-glasshouse.jpg",
    width: 1400,
    height: 1400,
    alt: "Square twilight illustration of a timber rooftop conservatory lit by paper lanterns with potted ferns and a sleeping ginger cat",
    summary:
      "Evening light and architectural atmosphere study inside a rooftop timber conservatory overlooking city rooftops.",
    creativeBrief: [
      "Produced between commercial book cycles as a dedicated exploration of warm interior lantern glow against cool twilight slate skies. Square framing reinforces the quiet symmetry of overhead timber rafters.",
      "Beyond atmosphere, the study tested dense botanical foliage clustering alongside small lived-in studio props—terracotta pots, galvanized watering cans, and a ginger tabby curled on folded burlap.",
    ],
    process: [
      {
        step: "01",
        title: "Thumbnail & Rough Sketch",
        description:
          "Constructed the glasshouse timber truss grid in pencil before placing potting benches and hanging vine silhouettes.",
        image: "/artwork/dusk-in-the-glasshouse-sketch.jpg",
        width: 1400,
        height: 1400,
        alt: "Architectural thumbnail sketches and foliage line drawings",
      },
      {
        step: "02",
        title: "Color Script & Mood",
        description:
          "Contrasted cool dusk violet-blue rooftops outside the glass panes with amber rice-paper lantern warmth indoors.",
        image: "/artwork/dusk-in-the-glasshouse-color.jpg",
        width: 1400,
        height: 1400,
        alt: "Twilight slate blue and warm lantern amber gouache color studies",
      },
      {
        step: "03",
        title: "Final Commercial Piece",
        description:
          "Editioned as a signed giclée studio print on 310gsm cotton rag and archived for future literary cover commissions.",
        image: "/artwork/dusk-in-the-glasshouse.jpg",
        width: 1400,
        height: 1400,
        alt: "Final twilight glasshouse illustration with lanterns and sleeping ginger cat",
      },
    ],
    detailCrops: [
      {
        label: "Detail 01 · Lantern Glow & Rafters",
        caption:
          "Soft radial gouache luminance around rice-paper lanterns framing dusk city chimneys through mullioned glass.",
        image: "/artwork/dusk-in-the-glasshouse-detail-1.jpg",
        width: 800,
        height: 800,
        alt: "Close-up crop of glowing paper lanterns hanging from wooden glasshouse rafters",
      },
      {
        label: "Detail 02 · Potting Bench & Tabby Cat",
        caption:
          "Warm burlap weave, zinc watering can reflections, and relaxed tabby stripes anchored in crisp ink.",
        image: "/artwork/dusk-in-the-glasshouse-detail-2.jpg",
        width: 800,
        height: 800,
        alt: "Close-up crop of a ginger cat sleeping on a wooden potting table beside a metal watering can",
      },
    ],
  },
];

export function getAllProjects(): Project[] {
  return projectsData;
}

export function getFeaturedProjects(): Project[] {
  return projectsData.filter((project) => project.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projectsData.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  previous: Project;
  next: Project;
} {
  const index = projectsData.findIndex((project) => project.slug === slug);
  const safeIndex = index === -1 ? 0 : index;
  const previousIndex =
    (safeIndex - 1 + projectsData.length) % projectsData.length;
  const nextIndex = (safeIndex + 1) % projectsData.length;

  return {
    previous: projectsData[previousIndex],
    next: projectsData[nextIndex],
  };
}
