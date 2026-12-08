/**
 * Canonical production URL for all SEO-facing outputs.
 * Change this single value to migrate the canonical domain in the future.
 * Do NOT use window.location.origin or request Host headers for SEO URLs.
 */
export const SITE_URL = "https://deezprints.com";

export const LOGO_URL = "/assets/hero/hero-typography.svg";
export const LOGO_PNG = "/assets/logo.png";

export const CDN = "https://res.cloudinary.com/dsjnjbsgi/image/upload";

export const commercialConfig = {
  shippingKarachiFee: 200,
  shippingKarachiHeavyFee: 350,
  shippingNationwideFee: 450,
  shippingNationwideHeavyFee: 550,
  freeShippingThreshold: 5000,
  prepTimeKarachi: "Usually within 2 days",
  prepTimeNationwide: "Usually 2–3 days",
  deliveryTimeKarachi: "Usually delivered around day 3 after confirmation",
  deliveryTimeNationwide: "Preparation usually takes 2–3 days, followed by typically 3–4 additional days for courier delivery (can take longer depending on courier and destination)",
  exchangeWindow: "7 days",
  acceptedPaymentMethods: ["Easypaisa", "Bank Transfer (Meezan)", "Partial COD (Karachi only)"] as const,
};

export const site = {
  name: "Deez Prints",
  tagline: "Streetwear. Custom Prints. No limits.",
  email: "deezprints69@gmail.com",
  location: "Karachi, Pakistan",
  instagram: "https://www.instagram.com/deez_prints/",
  whatsappNumber: "923272487127",
  hours: "Online store — available 24/7",
  shippingFee: 200,
  shippingFeeHeavy: 350,
  shippingFeeNationwide: 450,
  shippingFeeNationwideHeavy: 550,
  freeShippingThreshold: 5000,
  deliveryTime: "Karachi: delivered around day 3 after confirmation | Outside Karachi: 2–3 days prep + typically 3–4 additional courier days",
  deliveryTimeKarachi: "Orders are usually prepared within 2 days and delivered around day 3 after confirmation",
  deliveryTimeNationwide: "Preparation usually takes 2–3 days. Courier delivery then typically takes around 3–4 additional days, but can take longer depending on the courier and destination",
  prepTime: "Karachi: usually within 2 days | Outside Karachi: usually 2–3 days",
  exchangeWindow: "7 days",
  couriers: "TCS, Leopards, M&P",
  orderPrepNotice: "Karachi: Orders are usually prepared within 2 days and delivered around day 3 after confirmation. Outside Karachi: Preparation usually takes 2–3 days. Courier delivery then typically takes around 3–4 additional days, but can take longer depending on the courier and destination.",
};

export interface PaymentMethodInfo {
  id: "easypaisa" | "meezan" | "cod";
  name: string;
  shortName: string;
  subtitle: string;
  eligibility: string;
  geographicNote: string;
  instructions: string;
  accountTitle?: string;
  accountNumber?: string;
  bankName?: string;
  logo?: string;
  isCod: boolean;
}

export const paymentMethodsConfig: PaymentMethodInfo[] = [
  {
    id: "easypaisa",
    name: "Easypaisa",
    shortName: "Easypaisa",
    subtitle: "Manual app transfer & WhatsApp receipt confirmation",
    eligibility: "Available nationwide (Karachi & outside Karachi)",
    geographicNote: "All destinations",
    instructions:
      "Place your order, transfer the payment via the Easypaisa app, then share your receipt screenshot on WhatsApp (+92 327 2487127) for confirmation.",
    accountTitle: "DEEZ PRINTS — MUHAMMAD HUZAIFA RIAZ",
    accountNumber: "03272487127",
    logo: "/assets/payment/easypaisa.svg",
    isCod: false,
  },
  {
    id: "meezan",
    name: "Bank Transfer (Meezan Bank)",
    shortName: "Meezan Bank",
    subtitle: "Direct online IBFT & WhatsApp receipt confirmation",
    eligibility: "Available nationwide (Karachi & outside Karachi)",
    geographicNote: "All destinations",
    instructions:
      "Place your order, transfer the payment via online banking or IBFT to Meezan Bank, then share your receipt screenshot on WhatsApp (+92 327 2487127) for confirmation.",
    bankName: "Meezan Bank",
    accountTitle: "DEEZ PRINTS — MUHAMMAD HUZAIFA RIAZ",
    accountNumber: "01890110481675",
    logo: "/assets/payment/meezan.svg",
    isCod: false,
  },
  {
    id: "cod",
    name: "Cash on Delivery",
    shortName: "Partial COD (Karachi Only)",
    subtitle: "Partial COD — advance required before production",
    eligibility: "Karachi only — partial advance required before production",
    geographicNote: "Karachi destinations only (advance payment required for all orders as they are custom-made)",
    instructions:
      "Partial COD: since every order is custom-printed specifically for you, a partial advance payment is required before production begins. The remaining balance is paid in cash to the rider upon delivery. Orders are confirmed via WhatsApp before dispatch.",
    isCod: true,
  },
];

export const bankDetails = {
  easypaisa: {
    id: "easypaisa" as const,
    title: "Easypaisa",
    businessName: "Deez Prints",
    accountTitle: "MUHAMMAD HUZAIFA RIAZ",
    displayTitle: "DEEZ PRINTS — MUHAMMAD HUZAIFA RIAZ",
    merchantNote: "Official verified payee for Deez Prints",
    accountNumber: "03272487127",
    logo: "/assets/payment/easypaisa.svg",
  },
  meezan: {
    id: "meezan" as const,
    title: "Meezan Bank",
    bankName: "Meezan Bank",
    businessName: "Deez Prints",
    accountTitle: "MUHAMMAD HUZAIFA RIAZ",
    displayTitle: "DEEZ PRINTS — MUHAMMAD HUZAIFA RIAZ",
    merchantNote: "Official verified payee for Deez Prints",
    accountNumber: "01890110481675",
    logo: "/assets/payment/meezan.svg",
  },
};

export function toAbsoluteImageUrl(path?: string | null): string {
  if (!path) return `${SITE_URL}/og-image.jpg`;
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${cleanPath}`;
}

/**
 * Returns a URL guaranteed to produce a 1200×630 JPEG suitable for OG/social previews.
 *
 * For Cloudinary images, injects transformation parameters (crop to fill + format jpeg).
 * For local/static assets, returns them as-is (they should already be 1200×630).
 * Falls back to the global og-image.jpg when no path is given.
 */
export function toOgImageUrl(path?: string | null): string {
  const abs = toAbsoluteImageUrl(path);

  // Detect Cloudinary URLs from either CDN account used in this project
  const cloudinaryMatch = abs.match(
    /^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload)(\/.*)?\/([^/]+)$/
  );
  if (cloudinaryMatch) {
    const base = cloudinaryMatch[1];
    // Strip any existing transformation segment and rebuild with OG transforms
    const rest = cloudinaryMatch[0].replace(base, "");
    // Remove existing transformation params (anything between /upload/ and the version or filename)
    const withoutTransforms = rest.replace(/\/(?:[a-z_]+_[^/,]+,?)+(?=\/v\d|\/[^v])/, "");
    // Inject: width 1200, height 630, crop fill, gravity auto, format jpg, quality auto
    return `${base}/c_fill,w_1200,h_630,g_auto,f_jpg,q_auto${withoutTransforms}`;
  }

  return abs;
}

export function whatsappLink(message: string) {
  const text = encodeURIComponent(message);
  return site.whatsappNumber
    ? `https://wa.me/${site.whatsappNumber}?text=${text}`
    : `https://www.instagram.com/deez_prints/`;
}

export const paymentMethods = ["Easypaisa", "Bank Transfer (Meezan)", "Partial COD (Karachi only)"];

/* ─── Shipping / Delivery Configuration ─────────────────────── */

export type DeliveryLocation = "karachi" | "nationwide";

export const SHIPPING_OPTIONS: Record<DeliveryLocation, {
  label: string;
  fee: number;
  heavyFee: number;
  method: string;
  description: string;
}> = {
  karachi: {
    label: "Karachi",
    fee: 200,
    heavyFee: 350,
    method: "Rider",
    description: "Karachi — Rs. 200 (up to 3 T-shirts / 1 Hoodie) or Rs. 350 via Rider",
  },
  nationwide: {
    label: "Nationwide Pakistan",
    fee: 450,
    heavyFee: 550,
    method: "Courier",
    description: "Nationwide — Rs. 450 (up to 3 T-shirts / 1 Hoodie) or Rs. 550 via Courier",
  },
};

export const aestheticSlugs = [
  "anime-archive",
  "comic-universe",
  "minimal-drops",
  "cinema-collection",
  "art-drop",
  "music-drops",
  "dark-artistry",
  "streetwear-essentials",
];

export type CollectionStatus = "ACTIVE" | "COMING_SOON";

import { sortAnimeArchive } from "@/data/animeArchiveOrder";

export type Collection = {
  slug: string;
  name: string;
  blurb: string;
  image: string;
  status: CollectionStatus;
  navHidden?: boolean;
  match: (p: { category: string; subcategory: string; aesthetic?: string }) => boolean;
  sortFeatured?: <T extends { id: string }>(products: T[]) => T[];
};

export const collections: Collection[] = [
  {
    slug: "anime-archive",
    name: "Anime Archive",
    blurb: "Iconic anime graphics inspired by classics and new-gen legends.",
    image: "/assets/collections/anime_archive_v3.webp",
    status: "ACTIVE",
    match: (p) => p.aesthetic === "anime-archive",
    sortFeatured: sortAnimeArchive,
  },
  {
    slug: "comic-universe",
    name: "Comic Universe",
    blurb: "Marvel, DC, Comics, Superheroes.",
    image: "/assets/collections/comic_universe.webp",
    status: "ACTIVE",
    match: (p) => p.aesthetic === "comic-universe",
  },
  {
    slug: "minimal-drops",
    name: "Minimal Drops",
    blurb: "Small chest prints, clean graphics, typography, symbols, understated everyday wear.",
    image: "/assets/collections/minimal_drops.webp",
    status: "ACTIVE",
    match: (p) => p.aesthetic === "minimal-drops",
  },
  {
    slug: "cinema-collection",
    name: "Cinema Collection",
    blurb: "Iconic films, unforgettable characters, and legendary moments brought to life.",
    image: "/assets/collections/cinema_collection.webp",
    status: "ACTIVE",
    match: (p) => p.aesthetic === "cinema-collection",
  },
  {
    slug: "art-drop",
    name: "Art Drop",
    blurb: "Experimental artwork, surreal graphics and limited releases.",
    image: "/assets/collections/art_drop.webp",
    status: "ACTIVE",
    navHidden: true,
        match: (p) => p.aesthetic === "art-drop" || p.subcategory === "tapestries" || p.title.toLowerCase().includes("abstract") || p.title.toLowerCase().includes("wings"),
  },
  {
    slug: "music-drops",
    name: "Music Drops",
    blurb: "Travis Scott, Metallica, Guns N' Roses — legendary artists on premium streetwear.",
    image: "/assets/collections/street_aesthetic.webp",
    status: "ACTIVE",
    navHidden: true,
        match: (p) => p.aesthetic === "music-drops" || /travis|utopia|metallica|guns|tbsm|seedhe|encore/i.test(p.title),
  },
  {
    slug: "dark-artistry",
    name: "Dark Artistry",
    blurb: "Gothic designs, dark fantasy, and mythological artwork.",
    image: "/assets/collections/street_aesthetic.webp",
    status: "ACTIVE",
    navHidden: true,
        match: (p) => p.aesthetic === "dark-artistry" || /berserk|skull|blade|guts|warrior|curse|ruinborn/i.test(p.title),
  },
  {
    slug: "streetwear-essentials",
    name: "Streetwear Essentials",
    blurb: "Bold typography, street energy and everyday statements.",
    image: "/assets/collections/street_aesthetic.webp",
    status: "ACTIVE",
    navHidden: true,
        match: (p) => !p.retired && (p.subcategory === "drop-shoulder" || p.subcategory === "acid-wash"),
  },
  {
    slug: "drop-shoulder",
    name: "Drop Shoulder",
    blurb: "Oversized cuts, heavyweight cotton.",
    image: "/assets/collections/drop_shoulder_cover_v3.jpg",
    status: "ACTIVE",
    match: (p) => p.subcategory === "drop-shoulder",
  },
  {
    slug: "acid-wash",
    name: "Acid Wash",
    blurb: "Hand-washed. No two identical.",
    image: "/assets/collections/acid_wash_cover_v3.jpg",
    status: "ACTIVE",
    match: (p) => p.subcategory === "acid-wash",
  },
  {
    slug: "t-shirts",
    name: "Regular Tees",
    blurb: "The everyday staple, printed loud.",
    image: "/assets/collections/regular_tees_cover_v3.jpg",
    status: "ACTIVE",
    match: (p) => p.category === "t-shirts" && ["regular", "graphic"].includes(p.subcategory),
  },
  {
    slug: "hoodies",
    name: "Hoodies",
    blurb: "Heavyweight 350+ GSM fleece streetwear hoodies built for the drop.",
    image: "https://res.cloudinary.com/okcxaese/image/upload/v1795549823/doctor-doom-iron-mask-black-hoodie-back.jpg",
    status: "ACTIVE",
    match: (p) => p.category === "hoodies" && p.subcategory === "hoodies",
  },
  {
    slug: "acid-wash-hoodies",
    name: "Acid Wash Hoodies",
    blurb: "Vintage mineral-washed heavyweight fleece hoodies. No two identical.",
    image: "https://res.cloudinary.com/okcxaese/image/upload/v1795549822/doctor-doom-iron-mask-black-acid-wash-hoodie-back.jpg",
    status: "ACTIVE",
    match: (p) => p.subcategory === "acid-wash-hoodies",
  },
  {
    slug: "tapestries",
    name: "Tapestries",
    blurb: "High-definition satin wall tapestries for your space.",
    image: "/assets/products/tapestries/berserk_eclipse_tapestry.webp",
    status: "ACTIVE",
    match: (p) => ["tapestries", "flags"].includes(p.subcategory),
  },
  {
    slug: "accessories",
    name: "Mugs",
    blurb: "Premium ceramic graphic mugs & drinkware. Exclusively delivered in Karachi.",
    image: `${CDN}/v1773596802/mug_collection_gntc3f.webp`,
    status: "ACTIVE",
    match: (p) => p.category === "accessories" || p.subcategory === "mugs",
  },
];

export const HERO_IMAGE = `${CDN}/v1772883554/berserkdropf_bed9qx.webp`;
export const CUSTOM_IMAGE = `${CDN}/v1773571102/place_d2aqxn.webp`;

export const faqs = [
  {
    q: "What payment methods do you accept?",
    category: "Payments",
    a: "We accept Easypaisa mobile wallet transfers, Meezan Bank direct transfers, and Partial COD (Karachi only). Since every order is custom-printed specifically for each customer, a partial advance payment is required before production begins. The remaining amount is paid in cash upon delivery. After placing your order, transfer the advance and share your receipt screenshot via WhatsApp (0327 2487127). Cash on Delivery orders in Karachi are confirmed via WhatsApp before dispatch.",
  },
  {
    q: "How long does delivery take?",
    category: "Shipping",
    a: "Karachi: Orders are usually prepared within 2 days and delivered around day 3 after confirmation. Outside Karachi: Preparation usually takes 2–3 days. Courier delivery then typically takes around 3–4 additional days, but can take longer depending on the courier and destination. Please note that preparation happens before courier transit, and these timings are estimates rather than guaranteed arrival dates (nationwide delivery does not mean 3–4 days total).",
  },
  {
    q: "What is your shipping fee?",
    a: "Up to 3 T-shirts or 1 Hoodie: Karachi Rs. 200 (via Rider) and Nationwide Pakistan Rs. 450 (via Courier). More than 3 T-shirts or more than 1 Hoodie: Karachi Rs. 350 (via Rider) and Nationwide Pakistan Rs. 550 (via Courier). Karachi orders of Rs. 5,000 or more qualify for FREE delivery (Karachi only). Please note: ceramic mugs are delivered only within Karachi.",
    category: "Shipping",
  },
  {
    q: "Do you deliver ceramic mugs nationwide?",
    category: "Shipping",
    a: "Due to the fragility of ceramic materials, our mugs are delivered exclusively within Karachi via local rider to guarantee 100% damage-free delivery. All apparel and tapestries are delivered nationwide across Pakistan.",
  },
  {
    q: "What is your exchange policy?",
    category: "Exchanges",
    a: "Exchange is available within 7 days only if you receive a defective item, incorrect product, or a different size than the one you ordered. Please check the size chart, fit and order details carefully before confirming your order. Incorrect size selection or change of mind is not eligible for exchange. Items must be unworn, unwashed, unused, and in original condition with original tags and packaging where applicable.",
  },
  {
    q: "Do you offer cash refunds?",
    category: "Refunds",
    a: "We generally do not issue cash refunds. However, if an ordered item is out of stock upon arrival or confirmed defective, we process a direct bank refund within 7 working days.",
  },
  {
    q: "How does Custom Printing work?",
    category: "Custom Orders",
    a: "Upload your artwork on our /custom-print page or send your high-res design to us on WhatsApp (+92 327 2487127). Our studio team will prepare a digital mockup for approval before printing.",
  },
  {
    q: "What sizes and colors are available?",
    category: "Sizing",
    a: "Acid Wash tees are available in Black, Grey, and Maroon (Sizes: S, M, L). Drop Shoulder tees come in Black, White, Grey, Red, Blue, Army Green, Beige, and Brown (Sizes: S, M, L, XL). Regular Tees come in Black, Charcoal, White, Steel Grey, Navy Blue, Army Green, Red, Beige, and Brown (Sizes: S, M, L, XL, XXL).",
  },
  {
    q: "Where are Deez Prints garments manufactured?",
    category: "Production",
    a: "All blanks and custom prints are proudly designed, manufactured, and hand-inspected in our main Karachi studio using industrial DTF and UV printing machinery.",
  },
  {
    q: "How do I track my package?",
    category: "Shipping",
    a: "Once your parcel is dispatched from our Karachi studio, you will receive a tracking link and consignment ID via Email and SMS to monitor delivery on TCS or Leopards tracking portals.",
  },
  {
    q: "Do you ship internationally?",
    category: "Shipping",
    a: "Currently, we deliver nationwide across Pakistan. We are preparing to launch worldwide international shipping soon. Message us on WhatsApp for international order inquiries.",
  },
];

export const sizes = ["S", "M", "L", "XL", "XXL"];

/* ─── Sitewide Color & Size Specifications ──────────────────── */
export const ACID_WASH_SIZES = ["S", "M", "L"] as const;
export const ACID_WASH_COLORS = ["Black", "Grey", "Maroon"] as const;
export const ACID_WASH_SIZE_CHART = [
  { size: "Small", chest: '22"', length: '28"' },
  { size: "Medium", chest: '23"', length: '29"' },
  { size: "Large", chest: '24"', length: '30"' },
] as const;

export const ACID_WASH_HOODIE_SIZES = ["M"] as const;
export const ACID_WASH_HOODIE_SIZE_CHART = [
  { size: "Small", chest: '22"', length: '27"' },
  { size: "Medium", chest: '23"', length: '27.5"' },
  { size: "Large", chest: '24"', length: '28"' },
] as const;

export const HOODIE_SIZES = ["S", "M", "L", "XL"] as const;
export const HOODIE_SIZE_CHART = [
  { size: "Small", chest: '20"', length: '26"' },
  { size: "Medium", chest: '21"', length: '27"' },
  { size: "Large", chest: '22"', length: '28"' },
  { size: "XL", chest: '23"', length: '29"' },
] as const;

export const REGULAR_TEE_SIZES = ["S", "M", "L", "XL", "XXL"] as const;
export const REGULAR_TEE_SIZE_CHART = [
  { size: "Small", chest: '19"', length: '26"' },
  { size: "Medium", chest: '20"', length: '27"' },
  { size: "Large", chest: '21"', length: '28"' },
  { size: "XL", chest: '22"', length: '29"' },
  { size: "XXL", chest: '23"', length: '30"' },
] as const;
export const REGULAR_TEE_COLORS = [
  "Black",
  "Charcoal",
  "White",
  "Steel Grey",
  "Navy Blue",
  "Army Green",
  "Red",
  "Beige",
  "Brown",
] as const;

export const DROP_SHOULDER_SIZES = ["S", "M", "L", "XL"] as const;
export const DROP_SHOULDER_SIZE_CHART = [
  { size: "Small", chest: '21"', length: '27"' },
  { size: "Medium", chest: '22"', length: '28"' },
  { size: "Large", chest: '23"', length: '29"' },
  { size: "XL", chest: '24"', length: '30"' },
] as const;
export const DROP_SHOULDER_COLORS = [
  "Black",
  "White",
  "Grey",
  "Red",
  "Blue",
  "Army Green",
  "Beige",
  "Brown",
] as const;

export const COLOR_HEX_MAP: Record<string, string> = {
  Black: "#0a0a0a",
  Charcoal: "#363636",
  White: "#ffffff",
  "Steel Grey": "#71717a",
  "Navy Blue": "#1e3a8a",
  "Army Green": "#3f4e38",
  Red: "#dc2626",
  Beige: "#d6c0b3",
  Brown: "#5c3d2e",
  Grey: "#52525b",
  Maroon: "#6b1d2f",
  Blue: "#2563eb",
};

export const usps = [
  { title: "Premium Quality", body: "Top-notch fabric & prints" },
  { title: "Fast Dispatch", body: "2–3 days prep before dispatch" },
  { title: "Secure Payments", body: "Easypaisa, Meezan & Partial COD (Karachi)" },
  { title: "7-Day Exchange", body: "Defect or wrong item replacement" },
];

export const navLinks = [
  { label: "Shop", to: "/collections" },
  { label: "Custom Print", to: "/custom-print" },
  { label: "Tapestries", to: "/collections/tapestries" },
  { label: "Mugs", to: "/collections/accessories" },
  { label: "Our Work", to: "/our-work" },
  { label: "About", to: "/about" },
];
