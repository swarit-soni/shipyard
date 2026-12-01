export type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  tagline: string;
  description: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  specs: string[];
  inStock: boolean;
  badge?: string;
};

export const products: Product[] = [
  {
    id: "wave-runner",
    name: "Wave Runner",
    price: 129,
    category: "Footwear",
    tagline: "Lightweight knit runner built for wet docks and city pavement.",
    description:
      "Engineered with a quick-dry hydrophobic mesh upper and high-grip siped outsole, the Wave Runner transitions effortlessly from harbor boardwalks to daily miles.",
    image: "/products/wave-runner.jpg",
    imageWidth: 900,
    imageHeight: 900,
    specs: ["245g weight", "Hydrophobic knit upper", "Siped rubber outsole"],
    inStock: true,
    badge: "Best Seller",
  },
  {
    id: "harbor-pack",
    name: "Harbor Pack 24L",
    price: 168,
    category: "Bags",
    tagline: "Weatherproof roll-top daypack with padded 16-inch laptop sleeve.",
    description:
      "Constructed from recycled 840D ballistic nylon with welded seams and anodized aluminum hardware. Keeps gear bone-dry through coastal squalls.",
    image: "/products/harbor-pack.jpg",
    imageWidth: 900,
    imageHeight: 900,
    specs: ["24L capacity", "IPX5 weatherproof", "16-inch laptop sleeve"],
    inStock: true,
  },
  {
    id: "tide-chronograph",
    name: "Tide Chronograph",
    price: 295,
    category: "Watches",
    tagline: "Brushed titanium field watch with dual-time bezel and 100m rating.",
    description:
      "A slim 10.5mm Grade 5 titanium case paired with sapphire crystal and Swiss Super-LumiNova indices for crisp legibility at dawn.",
    image: "/products/tide-chronograph.jpg",
    imageWidth: 900,
    imageHeight: 900,
    specs: ["40mm titanium case", "Sapphire crystal", "100m water resistance"],
    inStock: true,
    badge: "New",
  },
  {
    id: "deck-anorak",
    name: "Deck Anorak",
    price: 215,
    category: "Outerwear",
    tagline: "Three-layer breathable shell with storm hood and kangaroo pocket.",
    description:
      "Cut for unrestricted movement with articulated sleeves, taped seams, and a packable hood that stows cleanly into the collar.",
    image: "/products/deck-anorak.jpg",
    imageWidth: 900,
    imageHeight: 900,
    specs: ["3-layer membrane", "20,000mm waterproof", "Packable storm hood"],
    inStock: true,
  },
  {
    id: "compass-flask",
    name: "Compass Flask 750ml",
    price: 42,
    category: "Gear",
    tagline: "Double-wall vacuum insulated bottle with matte powder coat.",
    description:
      "Keeps coffee hot for 12 hours or water chilled for 24. Wide-mouth opening fits ice cubes and standard trail filters.",
    image: "/products/compass-flask.jpg",
    imageWidth: 900,
    imageHeight: 900,
    specs: ["750ml volume", "18/8 stainless steel", "BPA-free leakproof cap"],
    inStock: true,
  },
  {
    id: "beacon-lantern",
    name: "Beacon Lantern",
    price: 78,
    category: "Gear",
    tagline: "Rechargeable warm-LED camp lantern with stepless dimming.",
    description:
      "Casts a 360-degree warm glow up to 320 lumens and doubles as a USB-C power bank for topping up devices off-grid.",
    image: "/products/beacon-lantern.jpg",
    imageWidth: 960,
    imageHeight: 1593,
    specs: ["320 lumens max", "60-hour runtime", "USB-C power bank"],
    inStock: false,
  },
  {
    id: "rigging-gloves",
    name: "Rigging Gloves",
    price: 54,
    category: "Accessories",
    tagline: "Reinforced goat-leather palm with breathable stretch backhand.",
    description:
      "Built for rope work, bike commutes, and chilly mornings. Pre-curved fingers eliminate bunching when gripping.",
    image: "/products/rigging-gloves.jpg",
    imageWidth: 960,
    imageHeight: 720,
    specs: ["Reinforced leather palm", "Stretch nylon back", "Touchscreen thumb"],
    inStock: true,
  },
  {
    id: "mariner-beanie",
    name: "Mariner Beanie",
    price: 36,
    category: "Accessories",
    tagline: "Fine-ribbed merino wool watch cap that breathes and insulates.",
    description:
      "Knitted in small batches from 100% extra-fine Australian merino wool. Soft against skin, naturally odor-resistant, and sized for a snug cuff.",
    image: "/products/mariner-beanie.jpg",
    imageWidth: 734,
    imageHeight: 1026,
    specs: ["100% merino wool", "Rib-knit cuff", "One size fits most"],
    inStock: true,
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
