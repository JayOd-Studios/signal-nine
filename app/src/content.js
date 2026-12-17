import dialImage from "./assets/signal-dial.webp";
import metalImage from "./assets/signal-metal.webp";
import nightImage from "./assets/signal-night.webp";
import deskImage from "./assets/signal-desk.webp";
import shelfImage from "./assets/signal-shelf.webp";
import benchImage from "./assets/signal-bench.webp";

export const features = [
  {
    id: "two-hands",
    num: "01",
    image: dialImage,
    alt: "Close view of a pale clock dial with thin black hour marks and slim hands.",
    title: "Two hands",
    copy: "An hour hand, a minute hand, and a face you can read from across the room. No second hand, no date window, no glow."
  },
  {
    id: "one-metal",
    num: "02",
    image: metalImage,
    alt: "Close view of precision-machined brass components.",
    title: "One piece of metal",
    copy: "Milled from a single block of brass, brushed and sealed. No seams, no plastic, no sticker pretending to be a badge."
  },
  {
    id: "nothing-night",
    num: "03",
    image: nightImage,
    alt: "A dark desk lit by a single warm lamp at night.",
    title: "Nothing at night",
    copy: "The dial goes dark. There is no standby light, no charging LED and no screen dimming to a glow at 2am."
  }
];

export const plates = [
  {
    id: "studio",
    image: deskImage,
    alt: "An open notebook and pen on a desk in low morning sunlight.",
    caption: "Studio, 7am"
  },
  {
    id: "shelf",
    image: shelfImage,
    alt: "A small shaded lamp glowing on a dark shelf beside glass bottles.",
    caption: "Shelf, evening"
  },
  {
    id: "workshop",
    image: benchImage,
    alt: "Hand tools and a wood plane arranged on a workshop bench.",
    caption: "Workshop, midday"
  }
];

export const specs = [
  ["Dimensions", "92 × 92 × 38 mm"],
  ["Weight", "380 g"],
  ["Body", "Solid brass, brushed and sealed"],
  ["Battery", "72 hours · USB-C, 90-minute charge"],
  ["Movement", "Swiss quartz, ±10 seconds a month"],
  ["Sync", "Passive radio time signal — no account, no app"],
  ["In the box", "Clock, stand, USB-C cable, hex key, card"],
  ["Price", "$180 · ships March 2027"]
];
