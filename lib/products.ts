import { Category, Product } from "@/types";

export const products: Product[] = [
  {
    id: "nmb-001",
    slug: "merino-crewneck-sweater",
    name: "Merino Crewneck Sweater",
    price: 12900,
    imageUrl: "/images/sweater.png",
    description:
      "Featherweight merino in a relaxed crew. Warm, breathable, year-round.",
    longDescription:
      "Knit from 100% extra-fine merino wool, our crewneck is engineered for temperature regulation and drape. The relaxed cut falls cleanly over a shirt or solo, and the reinforced rib collar holds its shape through hundreds of wears.",
    category: "apparel",
    rating: 4.8,
    reviewCount: 248,
    badge: "bestseller",
    details: [
      "100% extra-fine merino wool",
      "Relaxed, drapey fit",
      "Reinforced ribbed collar and cuffs",
      "Machine wash cold, lay flat to dry",
    ],
  },
  {
    id: "nmb-002",
    slug: "japanese-denim-jacket",
    name: "Japanese Denim Jacket",
    price: 18900,
    imageUrl: "/images/jacket.png",
    description:
      "14oz selvedge denim cut for a tailored shoulder and lived-in fade.",
    longDescription:
      "Cut from 14oz Japanese selvedge and finished in a mid-wash that fades beautifully with wear. Chain-stitched hems, copper rivets, and a trimmed shoulder line make this a quiet staple you'll reach for for a decade.",
    category: "apparel",
    rating: 4.9,
    reviewCount: 164,
    details: [
      "14oz Kaihara selvedge denim",
      "Copper rivets, chain-stitched hem",
      "Tailored shoulder, regular body",
      "Unsanforized — expect gentle shrinkage on first wash",
    ],
  },
  {
    id: "nmb-003",
    slug: "french-terry-sweatpants",
    name: "French Terry Sweatpants",
    price: 8900,
    imageUrl: "/images/sweatpants.png",
    description:
      "Heavyweight loopback terry with a tapered leg. Weekend uniform.",
    longDescription:
      "Midweight French terry brushed on the inside for softness, with a tapered leg, clean side pockets, and a bound waistband that won't curl. The fit sits between athletic and relaxed.",
    category: "apparel",
    rating: 4.7,
    reviewCount: 312,
    details: [
      "380 gsm brushed French terry",
      "Tapered leg, elastic-free waistband",
      "Side and back pockets",
      "Machine wash cold, tumble low",
    ],
  },
  {
    id: "nmb-004",
    slug: "washed-linen-tee",
    name: "Washed Linen Tee",
    price: 6400,
    imageUrl: "/images/linen-tee.svg",
    description:
      "Garment-washed European linen with a slouchy, lived-in drape.",
    longDescription:
      "Woven in Portugal from 100% European flax and garment-washed for an immediate broken-in feel. Breathable, cool, and the rare linen that won't wrinkle into oblivion by noon.",
    category: "apparel",
    rating: 4.6,
    reviewCount: 89,
    badge: "new",
    details: [
      "100% European flax linen",
      "Garment-washed for softness",
      "Relaxed crew with dropped shoulder",
      "Woven in Portugal",
    ],
  },
  {
    id: "nmb-005",
    slug: "canvas-weekender-bag",
    name: "Canvas Weekender Bag",
    price: 24900,
    imageUrl: "/images/weekender.svg",
    description:
      "Waxed cotton canvas with full-grain leather trim. Carries a weekend.",
    longDescription:
      "A one-bag carry built around a 35-liter main compartment, antique brass hardware, and full-grain vegetable-tanned leather handles that darken with use. Internal zip pocket and padded laptop sleeve.",
    category: "accessories",
    rating: 4.9,
    reviewCount: 76,
    badge: "limited",
    details: [
      "18oz waxed cotton canvas",
      "Full-grain vegetable-tanned leather",
      "35L capacity, padded 16\" laptop sleeve",
      "Antique brass YKK hardware",
    ],
  },
  {
    id: "nmb-006",
    slug: "ribbed-wool-beanie",
    name: "Ribbed Wool Beanie",
    price: 4200,
    imageUrl: "/images/beanie.svg",
    description:
      "Merino-cashmere blend in a tight 2x2 rib. Holds shape, stays warm.",
    longDescription:
      "A 70/30 merino-cashmere blend knit on vintage machines in Scotland. The double-folded cuff adds structure without bulk, and the yarn softens with each wash.",
    category: "accessories",
    rating: 4.8,
    reviewCount: 203,
    details: [
      "70% merino, 30% cashmere",
      "2x2 rib, double cuff",
      "Knit in Hawick, Scotland",
      "Hand wash, reshape flat",
    ],
  },
  {
    id: "nmb-007",
    slug: "bifold-leather-wallet",
    name: "Bifold Leather Wallet",
    price: 7800,
    imageUrl: "/images/wallet.svg",
    description:
      "Slim bifold in full-grain Horween leather. Patinas with character.",
    longDescription:
      "Cut from Horween Chromexcel, skived by hand, and saddle-stitched edge-to-edge. Four card slots, a billfold, and no wasted millimeters. Develops a deep patina within a few months.",
    category: "accessories",
    rating: 4.9,
    reviewCount: 421,
    badge: "bestseller",
    details: [
      "Horween Chromexcel full-grain leather",
      "Saddle-stitched by hand",
      "4 card slots + billfold",
      "Made in Chicago, IL",
    ],
  },
  {
    id: "nmb-008",
    slug: "organic-cotton-socks",
    name: "Organic Cotton Socks (3-Pack)",
    price: 2800,
    imageUrl: "/images/socks.svg",
    description:
      "Cushioned crew socks in GOTS-certified cotton. An everyday upgrade.",
    longDescription:
      "Combed organic cotton knit with a terry footbed and reinforced heel and toe. Three neutral tones per pack — the kind of socks you quietly notice are better.",
    category: "accessories",
    rating: 4.7,
    reviewCount: 544,
    details: [
      "GOTS-certified organic cotton",
      "Terry-loop cushioned footbed",
      "Reinforced heel and toe",
      "Pack of 3: oat, fog, ink",
    ],
  },
];

export const categories: { value: Category | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "apparel", label: "Apparel" },
  { value: "accessories", label: "Accessories" },
  { value: "home", label: "Home" },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getRelatedProducts(
  product: Product,
  limit: number = 3
): Product[] {
  return products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, limit);
}
