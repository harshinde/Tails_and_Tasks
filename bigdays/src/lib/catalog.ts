export type Category = "school" | "festivals" | "hisaab" | "shaadi" | "named";

export type Cover = "sage" | "butter" | "coral" | "paper";

export type Doodle =
  | "calendar"
  | "marigold"
  | "rupee"
  | "rings"
  | "pencil"
  | "train"
  | "tiffin";

export type Product = {
  slug: string;
  title: string;
  short: string;
  lede: string;
  category: Category;
  pages: number;
  price: number;
  salePrice: number;
  cover: Cover;
  doodle: Doodle;
  coverTitle: string;
  coverSub: string;
  inside: string[];
  sample: string;
};

export const SALE_LABEL = "Through 15 January";
export const SALE_UNTIL = "15 January 2027";

/** Wedding season runs through mid-January. After that, show list prices. */
export function saleIsOn(now = new Date()): boolean {
  return now.getTime() < new Date("2027-01-15T18:30:00+05:30").getTime();
}

export function rupee(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function payPrice(product: Product, onSale: boolean): number {
  return onSale ? product.salePrice : product.price;
}

export const categories: { id: Category | "all"; label: string; href: string }[] = [
  { id: "all", label: "All", href: "/shop" },
  { id: "school", label: "School", href: "/shop#school" },
  { id: "festivals", label: "Festivals", href: "/shop#festivals" },
  { id: "hisaab", label: "Hisaab", href: "/shop#hisaab" },
  { id: "shaadi", label: "Shaadi", href: "/shop#shaadi" },
  { id: "named", label: "Named", href: "/shop#named" },
];

export const categoryCards: {
  id: Category;
  title: string;
  text: string;
  cover: Cover;
  doodle: Doodle;
}[] = [
  {
    id: "school",
    title: "School",
    text: "The year, the week, and the exam on the calendar.",
    cover: "sage",
    doodle: "calendar",
  },
  {
    id: "festivals",
    title: "Festivals",
    text: "Diwali, Holi, Eid, and the dates that fill the house.",
    cover: "butter",
    doodle: "marigold",
  },
  {
    id: "hisaab",
    title: "Hisaab",
    text: "Money pages that stay kind when the month gets loud.",
    cover: "coral",
    doodle: "rupee",
  },
  {
    id: "shaadi",
    title: "Shaadi",
    text: "Checklists from the mehendi to the vidaai.",
    cover: "paper",
    doodle: "rings",
  },
];

export const products: Product[] = [
  {
    slug: "shaadi-binder",
    title: "Shaadi Binder",
    short: "Guest list, vendors, shagun, and the week itself.",
    lede: "A wedding here is rarely one afternoon. This binder holds the events, the people, the money already paid, and the morning-of page, without turning the month into a spreadsheet.",
    category: "shaadi",
    pages: 24,
    price: 499,
    salePrice: 349,
    cover: "paper",
    doodle: "rings",
    coverTitle: "Shaadi Binder",
    coverSub: "24 pages, mehendi to vidaai",
    sample: "shaadi-binder",
    inside: [
      "How to use the binder, on one page",
      "The wedding week at a glance",
      "A page each for engagement, mehendi, haldi, sangeet, wedding, and reception",
      "Guest list with side, city, and where they are staying",
      "Vendor sheet: name, advance, balance, phone",
      "Shagun and gift log",
      "Trousseau checklist",
      "Outfit and jewellery by event",
      "The day-before page and the morning-of page",
    ],
  },
  {
    slug: "monthly-hisaab",
    title: "Monthly Hisaab",
    short: "One month of the house, on twelve calm pages.",
    lede: "Income, rent, school fees, kirana, and the festival line that always arrives. Twelve monthly sheets so December does not have to borrow from February.",
    category: "hisaab",
    pages: 12,
    price: 149,
    salePrice: 99,
    cover: "coral",
    doodle: "rupee",
    coverTitle: "Monthly Hisaab",
    coverSub: "12 pages, one per month",
    sample: "monthly-hisaab",
    inside: [
      "A cover note for how to fill a month",
      "Twelve monthly sheets, April through March",
      "Lines for salary, rent, fees, EMIs, and kirana",
      "A festival and gift line that is allowed to be large",
      "A small “left for the month” box",
      "A notes strip for the thing you always forget",
    ],
  },
  {
    slug: "school-year-kit",
    title: "School Year Kit",
    short: "Timetable, homework week, and the tiffin note.",
    lede: "For the parent who is also the reminder system. A year page, a weekly timetable, a homework strip, and a tiffin note that can live on the fridge.",
    category: "school",
    pages: 20,
    price: 349,
    salePrice: 249,
    cover: "sage",
    doodle: "calendar",
    coverTitle: "School Year Kit",
    coverSub: "20 pages for the school year",
    sample: "school-year-kit",
    inside: [
      "Year at a glance, with term breaks",
      "Exam windows you can shade in",
      "Weekly class timetable",
      "Homework and project strip",
      "Parent-teacher meeting notes",
      "A fridge tiffin note",
      "Fee and book receipt log",
    ],
  },
  {
    slug: "exam-countdown",
    title: "Exam Countdown",
    short: "Revision blocks for the weeks that matter.",
    lede: "A short pack for Class 10 and Class 12 season. Subjects down the side, days across, and a nightly stop time so the plan has an end.",
    category: "school",
    pages: 8,
    price: 199,
    salePrice: 149,
    cover: "sage",
    doodle: "pencil",
    coverTitle: "Exam Countdown",
    coverSub: "8 pages for board season",
    sample: "exam-countdown",
    inside: [
      "Subject list and paper dates",
      "A 21-day revision grid",
      "Daily page: three blocks and a stop time",
      "Formula or map pocket list",
      "The night-before page, which is deliberately short",
    ],
  },
  {
    slug: "diwali-at-home",
    title: "Diwali at Home",
    short: "Cleaning, lights, gifts, and the sweet box.",
    lede: "A house list for the week Diwali actually takes. Not a craft catalogue. The rooms, the people, the mithai, and the one evening you want kept clear.",
    category: "festivals",
    pages: 10,
    price: 249,
    salePrice: 175,
    cover: "butter",
    doodle: "marigold",
    coverTitle: "Diwali at Home",
    coverSub: "10 pages for the week",
    sample: "diwali-at-home",
    inside: [
      "Room-by-room cleaning list",
      "Lights and diyas, counted",
      "Gift list with a budget line",
      "Sweet box and faral plan",
      "Who is coming, and which evening is quiet",
      "A kids’ page: one rangoli, one card",
    ],
  },
  {
    slug: "holi-weekend",
    title: "Holi Weekend",
    short: "Colours, clothes, and the Monday after.",
    lede: "Two days, then school again. A pack for colours, white clothes, the neighbours, and the oil you will wish you had bought on Friday.",
    category: "festivals",
    pages: 6,
    price: 149,
    salePrice: 99,
    cover: "butter",
    doodle: "marigold",
    coverTitle: "Holi Weekend",
    coverSub: "6 pages, Friday to Monday",
    sample: "holi-weekend",
    inside: [
      "Friday shop list",
      "Who is playing, and who is staying dry",
      "Clothes set aside",
      "Monday school bag reset",
    ],
  },
  {
    slug: "festival-shopping",
    title: "Festival Shopping List",
    short: "Gifts, clothes, and a number you chose first.",
    lede: "Write the amount at the top before the market. Then the list. It works for Diwali, Eid, Onam, or a wedding you are attending.",
    category: "hisaab",
    pages: 4,
    price: 129,
    salePrice: 89,
    cover: "coral",
    doodle: "rupee",
    coverTitle: "Festival Shopping",
    coverSub: "4 pages, amount first",
    sample: "festival-shopping",
    inside: [
      "Amount chosen before you leave",
      "People and what you are taking them",
      "Clothes and alterations",
      "A coming-home total",
    ],
  },
  {
    slug: "name-pack",
    title: "My Name Pack",
    short: "Their name to trace, in English or Hindi.",
    lede: "Type a first name, pick a script, and print a tracing page made for that child. The sample shows the name. The full pack adds letter practice and a certificate.",
    category: "named",
    pages: 8,
    price: 249,
    salePrice: 175,
    cover: "butter",
    doodle: "pencil",
    coverTitle: "My Name Pack",
    coverSub: "8 pages, their name on each",
    sample: "name-pack",
    inside: [
      "Name tracing page, dashed, with a start dot",
      "First-letter practice",
      "A certificate with their name",
      "A favourite-thing drawing frame",
      "English or Devanagari, whichever you type",
    ],
  },
  {
    slug: "night-train",
    title: "The Night Train to Nani’s",
    short: "A winter story with their name on the cover.",
    lede: "A mango in the bag, a blue sweater, and a train that leaves after dinner. Read the first pages here. The printable copy puts their name in the story.",
    category: "named",
    pages: 16,
    price: 299,
    salePrice: 199,
    cover: "sage",
    doodle: "train",
    coverTitle: "Night Train",
    coverSub: "16 pages, a name on the cover",
    sample: "night-train",
    inside: [
      "Cover with their name",
      "The platform page",
      "The berth and the mango",
      "Nani at the station in the morning",
      "A printable copy for bedtime",
    ],
  },
];

export const freshSlugs = ["shaadi-binder", "monthly-hisaab", "school-year-kit"];

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function productsIn(category: Category): Product[] {
  return products.filter((product) => product.category === category);
}

export type Post = {
  slug: string;
  title: string;
  dek: string;
  date: string;
  minutes: number;
};

export const posts: Post[] = [
  {
    slug: "print-a4-at-the-xerox-shop",
    title: "How to print an A4 page at the xerox shop",
    dek: "What to say at the counter so the dog-ear and the margins survive.",
    date: "1 December 2026",
    minutes: 4,
  },
  {
    slug: "a-shaadi-month-on-one-page",
    title: "A shaadi month, on one page",
    dek: "The twelve lines that matter when the wedding is not a single day.",
    date: "20 November 2026",
    minutes: 5,
  },
  {
    slug: "hisaab-that-survives-a-festival",
    title: "A hisaab that survives a festival",
    dek: "Put the festival on its own line. The rest of the month can stay honest.",
    date: "2 November 2026",
    minutes: 4,
  },
];

export function getPost(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}

export const letterWord: Record<string, string> = {
  a: "auto",
  b: "bangle",
  c: "chai",
  d: "diya",
  e: "elephant",
  f: "flute",
  g: "guava",
  h: "haldi",
  i: "imli",
  j: "jalebi",
  k: "kite",
  l: "lotus",
  m: "mango",
  n: "neem",
  o: "orange",
  p: "peacock",
  q: "quilt",
  r: "rain",
  s: "star",
  t: "train",
  u: "umbrella",
  v: "veena",
  w: "well",
  x: "xylophone",
  y: "yarn",
  z: "zebra",
};

const DEVANAGARI = /[\u0900-\u097F]/;

export function cleanName(raw: string): string {
  const trimmed = raw.replace(/\s+/g, " ").trim().slice(0, 18);
  return trimmed.replace(/[^A-Za-z\u0900-\u097F '\-]/g, "");
}

export function nameScript(name: string): "hi" | "en" {
  return DEVANAGARI.test(name) ? "hi" : "en";
}

export function whatsAppOrder(product: Product, onSale: boolean): string {
  const price = rupee(payPrice(product, onSale));
  const text = `Bigdays order: ${product.title} (${price}). A4 printable.`;
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}
