import dialImage from "./assets/signal-dial.webp";
import metalImage from "./assets/signal-metal.webp";
import nightImage from "./assets/signal-night.webp";
import deskImage from "./assets/signal-desk.webp";
import shelfImage from "./assets/signal-shelf.webp";
import benchImage from "./assets/signal-bench.webp";

export const firstRun = 500;
export const unitPrice = 180;

export const features = [
  {
    id: "two-hands",
    image: dialImage,
    alt: "Close view of a pale clock dial with thin black hour marks and slim hands.",
    title: "Two hands",
    copy: "An hour hand, a minute hand, and a face you can read from across the room. No second hand, no date window, no glow."
  },
  {
    id: "one-metal",
    image: metalImage,
    alt: "Close view of precision-machined brass components.",
    title: "One piece of metal",
    copy: "Milled from a single block of brass, brushed and sealed. No seams, no plastic, no sticker pretending to be a badge.",
    glare: true
  },
  {
    id: "nothing-night",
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
    id: "workshop",
    image: benchImage,
    alt: "Hand tools and a wood plane arranged on a workshop bench.",
    caption: "Workshop, midday"
  },
  {
    id: "shelf",
    image: shelfImage,
    alt: "A small shaded lamp glowing on a dark shelf beside glass bottles.",
    caption: "Shelf, evening"
  }
];

export const specs = [
  {
    label: "Dimensions",
    static: "92 × 92 × 38 mm",
    ticker: { to: 92, prefix: "", suffix: " × 92 × 38 mm" },
    mono: true
  },
  {
    label: "Weight",
    static: "380 g",
    ticker: { to: 380, prefix: "", suffix: " g" },
    mono: true
  },
  {
    label: "Body",
    static: "Solid brass, brushed and sealed"
  },
  {
    label: "Battery",
    static: "72 hours · USB-C, 90-minute charge",
    ticker: { to: 72, prefix: "", suffix: " hours · USB-C, 90-minute charge" },
    mono: true
  },
  {
    label: "Movement",
    static: "Swiss quartz, ±10 seconds a month",
    before: "Swiss quartz, ",
    monoNum: "±10 seconds a month"
  },
  {
    label: "Sync",
    static: "Passive radio time signal — no account, no app"
  },
  {
    label: "In the box",
    static: "Clock, stand, USB-C cable, hex key, card"
  },
  {
    label: "Price",
    static: "$180, ships March 2027",
    ticker: { to: 180, prefix: "$", suffix: ", ships March 2027" },
    mono: true,
    price: true
  }
];

export const orderNotes = [
  "March 2027 shipping",
  "Free cancellation",
  "Two-year warranty"
];
