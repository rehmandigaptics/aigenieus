/**
 * One original photograph per inner page. A page shows its image as soon as
 * the entry exists here, and closes up neatly when it doesn't.
 */
export type ImageKey =
  | "about"
  | "solutions"
  | "agents"
  | "automation"
  | "generative"
  | "chatbots"
  | "software"
  | "consulting"
  | "industries"
  | "healthcare"
  | "realEstate"
  | "ecommerce"
  | "finance"
  | "education"
  | "professional"
  | "product"
  | "process"
  | "faqs"
  | "contact"
  | "start"
  // Second pictures, further down their pages.
  | "about2"
  | "about3"
  | "agents2"
  | "software2"
  | "generative2"
  | "healthcare2"
  | "realEstate2"
  | "ecommerce2"
  | "finance2"
  | "education2"
  | "professional2"
  // One per phase of the process.
  | "process1"
  | "process2"
  | "process3"
  | "process4"
  | "process5"
  // The six pictures in the industries directory. Each differs from that page's own.
  | "dirHealthcare"
  | "dirRealEstate"
  | "dirEcommerce"
  | "dirFinance"
  | "dirEducation"
  | "dirProfessional";

/** focus: the point to keep in view when a frame crops the picture. */
export const images: Partial<Record<ImageKey, { src: string; alt: string; focus?: string }>> = {
  about: {
    src: "/images/about/studio-at-dusk.webp",
    alt: "An empty studio at dusk, two monitors still glowing on a long desk above the city",
  },
  about2: {
    src: "/images/about/robot-hand-on-workbench.webp",
    alt: "A half-built metal robot hand on a workbench beside a sketchbook and brass screws",
  },
  about3: {
    src: "/images/about/studio-lunch-table.webp",
    alt: "A long studio lunch table in morning light, with a laptop closed and pushed aside",
  },
  solutions: {
    src: "/images/solutions/data-centre-aisle.webp",
    alt: "The central aisle of a data centre, lined with dark server cabinets and small blue lights",
  },
  agents: {
    src: "/images/ai-agent-development/control-desk.webp",
    alt: "A curved steel control desk with one glowing blue button and an empty chair",
    focus: "26% 50%",
  },
  agents2: {
    src: "/images/ai-agent-development/returns-desk.webp",
    alt: "An opened parcel with a brass lamp inside, next to a scanner and a tablet",
    focus: "4% 50%",
  },
  automation: {
    src: "/images/business-process-automation/sorting-line.webp",
    alt: "Parcels and document trays moving along a curved conveyor past robotic arms",
  },
  generative: {
    src: "/images/generative-ai/campaign-table.webp",
    alt: "A folded navy jacket on a studio table with fabric swatches and mountain prints",
  },
  generative2: {
    src: "/images/generative-ai/printing-press.webp",
    alt: "Blue and black sheets running through a large printing press",
  },
  chatbots: {
    src: "/images/chatbots-virtual-assistants/phone-on-sofa.webp",
    alt: "A phone showing two chat bubbles on the arm of a sofa at night",
  },
  software: {
    src: "/images/custom-ai-software/pump-and-tablet.webp",
    alt: "A blue industrial pump with a rugged tablet in front showing its outline",
    focus: "22% 50%",
  },
  software2: {
    src: "/images/custom-ai-software/wireframes-on-wall.webp",
    alt: "Paper wireframes pinned in rows above a bright desk with a phone prototype",
  },
  consulting: {
    src: "/images/ai-consulting-strategy/boardroom-cards.webp",
    alt: "Rows of blank cards on a boardroom table at dusk, one of them blue",
  },
  industries: {
    src: "/images/industries/city-at-blue-hour.webp",
    alt: "A city from above at blue hour, with a hospital, warehouses, offices and homes",
  },
  healthcare: {
    src: "/images/healthcare/quiet-patient-room.webp",
    alt: "A bright hospital room with an armchair pulled close to a made bed",
  },
  realEstate: {
    src: "/images/real-estate/house-at-dusk.webp",
    alt: "A modern concrete and glass house at dusk, reflected in a still pool",
  },
  ecommerce: {
    src: "/images/ecommerce/warehouse-robots.webp",
    alt: "Low robots carrying shelves of boxes down a long warehouse aisle",
  },
  professional: {
    src: "/images/professional-services/library-desk.webp",
    alt: "A brass lamp, a laptop and an open folder on a long table in a law library",
  },
};
