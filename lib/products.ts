export const CATEGORIES = [
  { id: "native", label: "Native" },
  { id: "suits", label: "Suits" },
  { id: "shirts", label: "Shirts" },
] as const;

export type CategoryId = (typeof CATEGORIES)[number]["id"];

export interface Photo {
  src: string;
  alt: string;
}

export interface Product {
  slug: string;
  name: string;
  category: CategoryId;
  /** Sample prices for the demo. Each currency has its own list price. */
  price: { NGN: number; USD: number };
  summary: string;
  pieces: string[];
  photos: Photo[];
}

export const PRODUCTS: Product[] = [
  {
    slug: "marigold-suit",
    name: "Marigold suit",
    category: "suits",
    price: { NGN: 285000, USD: 195 },
    summary: "A two-button suit with its own matching shirt, so the colour runs from collar to hem.",
    pieces: ["Jacket", "Shirt", "Trousers"],
    photos: [
      { src: "/photos/marigold-1.jpg", alt: "Marigold jacket and matching shirt, seen from the waist up" },
      { src: "/photos/marigold-2.jpg", alt: "The full marigold suit, standing" },
    ],
  },
  {
    slug: "charcoal-agbada",
    name: "Charcoal agbada",
    category: "native",
    price: { NGN: 340000, USD: 230 },
    summary: "A wide agbada in charcoal and ivory that drapes from the shoulder, over a tunic and trousers.",
    pieces: ["Agbada", "Tunic", "Trousers"],
    photos: [{ src: "/photos/agbada-1.jpg", alt: "Charcoal and ivory agbada with green beads and red slippers" }],
  },
  {
    slug: "sage-safari-suit",
    name: "Sage safari suit",
    category: "suits",
    price: { NGN: 210000, USD: 145 },
    summary: "A shirt-collar jacket with a hidden button line and flap pockets. Wear it buttoned up, no tie.",
    pieces: ["Safari jacket", "Trousers"],
    photos: [
      { src: "/photos/sage-1.jpg", alt: "Sage green safari suit, facing forward" },
      { src: "/photos/sage-2.jpg", alt: "Sage green safari suit, adjusting the cuff" },
    ],
  },
  {
    slug: "pistachio-kaftan",
    name: "Pistachio kaftan",
    category: "native",
    price: { NGN: 145000, USD: 99 },
    summary: "A knee-length kaftan with a chest pocket and three-quarter sleeves, with trousers to match.",
    pieces: ["Kaftan", "Trousers"],
    photos: [
      { src: "/photos/pistachio-1.jpg", alt: "Pistachio kaftan set worn with a striped cap" },
      { src: "/photos/pistachio-2.jpg", alt: "Pistachio kaftan set, hand on the chest" },
    ],
  },
  {
    slug: "shawl-tuxedo",
    name: "Shawl tuxedo",
    category: "suits",
    price: { NGN: 320000, USD: 218 },
    summary: "Black, with a satin shawl collar and a single button. Made for weddings and late dinners.",
    pieces: ["Jacket", "Trousers"],
    photos: [
      { src: "/photos/tuxedo-1.jpg", alt: "Black shawl-collar tuxedo, leaning against a stone wall" },
      { src: "/photos/tuxedo-2.jpg", alt: "Close view of the satin shawl collar" },
    ],
  },
  {
    slug: "oxblood-waistcoat-set",
    name: "Oxblood waistcoat set",
    category: "native",
    price: { NGN: 260000, USD: 178 },
    summary: "A stitched oxblood waistcoat over a white tunic, with an embroidered velvet wrapper.",
    pieces: ["Waistcoat", "Tunic", "Wrapper"],
    photos: [
      { src: "/photos/oxblood-1.jpg", alt: "Oxblood waistcoat, white tunic and embroidered velvet wrapper" },
      { src: "/photos/oxblood-2.jpg", alt: "The oxblood waistcoat set from the side" },
    ],
  },
  {
    slug: "olive-camp-shirt",
    name: "Olive camp shirt",
    category: "shirts",
    price: { NGN: 58000, USD: 40 },
    summary: "A boxy short-sleeved shirt with an open camp collar and one chest pocket.",
    pieces: ["Shirt"],
    photos: [
      { src: "/photos/olive-1.jpg", alt: "Olive camp-collar shirt with sunglasses" },
      { src: "/photos/olive-2.jpg", alt: "Close view of the olive shirt collar and pocket" },
    ],
  },
  {
    slug: "lion-back-tunic",
    name: "Lion-back tunic",
    category: "native",
    price: { NGN: 230000, USD: 157 },
    summary: "Plain ivory from the front. Turn around and there's a lion's head on the back.",
    pieces: ["Tunic", "Lace wrapper"],
    photos: [
      { src: "/photos/lion-1.jpg", alt: "Ivory tunic over a red lace wrapper, seen from the front" },
      { src: "/photos/lion-2.jpg", alt: "The back of the tunic with a lion's head design" },
    ],
  },
  {
    slug: "teal-dinner-jacket",
    name: "Teal dinner jacket",
    category: "suits",
    price: { NGN: 245000, USD: 168 },
    summary: "A deep teal jacket with a black satin shawl collar, for anyone tired of plain black.",
    pieces: ["Jacket", "Trousers"],
    photos: [{ src: "/photos/teal-1.jpg", alt: "Teal dinner jacket with a black satin collar and bow tie" }],
  },
];

export const findProduct = (slug: string) => PRODUCTS.find((product) => product.slug === slug);
