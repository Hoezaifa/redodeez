import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import {
  ALLOWED_CLOUDINARY_CLOUDS,
  CLOUDINARY_DELIVERY_PRESETS,
  getOptimizedCloudinaryUrl,
} from "../src/lib/cloudinaryDelivery";

let passed = 0;

function test(name: string, fn: () => void) {
  fn();
  passed++;
  console.log(`✅ PASS: ${name}`);
}

// 1. Fixed preset widths
test("defines strictly three fixed presets (160, 600, 1200) and allowlists okcxaese only", () => {
  assert.deepEqual(Object.keys(CLOUDINARY_DELIVERY_PRESETS).sort(), ["card", "detail", "thumbnail"]);
  assert.equal(CLOUDINARY_DELIVERY_PRESETS.thumbnail, 160);
  assert.equal(CLOUDINARY_DELIVERY_PRESETS.card, 600);
  assert.equal(CLOUDINARY_DELIVERY_PRESETS.detail, 1200);
  assert.deepEqual([...ALLOWED_CLOUDINARY_CLOUDS], ["okcxaese"]);
});

// 2. Main cloud (okcxaese) — all 3 presets & exact benchmarked DOOMSDAY / Carousel / RGBA PNG URLs
test("transforms okcxaese DOOMSDAY photo across all three presets with separate q_auto/f_auto", () => {
  const orig =
    "https://res.cloudinary.com/okcxaese/image/upload/v1795549894/cyclopes-x-doomsday-black-acid-wash-back.jpg";
  assert.equal(
    getOptimizedCloudinaryUrl(orig, "thumbnail"),
    "https://res.cloudinary.com/okcxaese/image/upload/c_limit,w_160/q_auto/f_auto/v1795549894/cyclopes-x-doomsday-black-acid-wash-back.jpg",
  );
  assert.equal(
    getOptimizedCloudinaryUrl(orig, "card"),
    "https://res.cloudinary.com/okcxaese/image/upload/c_limit,w_600/q_auto/f_auto/v1795549894/cyclopes-x-doomsday-black-acid-wash-back.jpg",
  );
  assert.equal(
    getOptimizedCloudinaryUrl(orig, "detail"),
    "https://res.cloudinary.com/okcxaese/image/upload/c_limit,w_1200/q_auto/f_auto/v1795549894/cyclopes-x-doomsday-black-acid-wash-back.jpg",
  );
});

test("transforms okcxaese CampaignCarousel PNG and nested folder paths", () => {
  const carousel =
    "https://res.cloudinary.com/okcxaese/image/upload/v1788958761/deez-prints/covers/sukuna_cursed_drop_shoulder.png";
  const result = getOptimizedCloudinaryUrl(carousel, "detail");
  assert.equal(
    result,
    "https://res.cloudinary.com/okcxaese/image/upload/c_limit,w_1200/q_auto/f_auto/v1788958761/deez-prints/covers/sukuna_cursed_drop_shoulder.png",
  );
  assert.ok(!result.includes("f_jpg"), "Must not force JPEG on PNG");
});

test("transforms okcxaese RGBA alpha-channel PNG without forcing JPEG", () => {
  const alphaPng =
    "https://res.cloudinary.com/okcxaese/image/upload/v1788970875/deez-prints/covers/sukuna_cursed_drop_shoulder_new.png";
  const result = getOptimizedCloudinaryUrl(alphaPng, "card");
  assert.equal(
    result,
    "https://res.cloudinary.com/okcxaese/image/upload/c_limit,w_600/q_auto/f_auto/v1788970875/deez-prints/covers/sukuna_cursed_drop_shoulder_new.png",
  );
  assert.ok(!result.includes("f_jpg"), "Must not force JPEG on transparency-capable PNG");
});

// 3. Legacy cloud (dsjnjbsgi) must pass through unchanged
test("leaves legacy dsjnjbsgi URLs unchanged across all presets", () => {
  const legacy = "https://res.cloudinary.com/dsjnjbsgi/image/upload/v1772739461/berserk_Bb_dsrns9.webp";
  assert.equal(getOptimizedCloudinaryUrl(legacy, "thumbnail"), legacy);
  assert.equal(getOptimizedCloudinaryUrl(legacy, "card"), legacy);
  assert.equal(getOptimizedCloudinaryUrl(legacy, "detail"), legacy);
});

// 4. Versionless Cloudinary URL
test("transforms versionless Cloudinary image/upload URL", () => {
  const url = "https://res.cloudinary.com/okcxaese/image/upload/deez-prints/acid/sample.jpg";
  assert.equal(
    getOptimizedCloudinaryUrl(url, "card"),
    "https://res.cloudinary.com/okcxaese/image/upload/c_limit,w_600/q_auto/f_auto/deez-prints/acid/sample.jpg",
  );
});

// 5. Self-hosted, data URI, blob URI, empty, and non-Cloudinary URLs remain unchanged
test("leaves self-hosted, data URI, blob URI, empty, and external non-Cloudinary URLs unchanged", () => {
  const unchanged = [
    "/assets/products/tapestries/berserk_eclipse_tapestry.webp",
    "/assets/gallery/our-work-01.webp",
    "data:image/jpeg;base64,/9j/4AAQSkZJRg==",
    "blob:https://deezprints.com/abc-123",
    "https://tmpfiles.org/dl/12345/artwork.png",
    "https://images.unsplash.com/photo-123",
    "https://api.cloudinary.com/v1_1/dsjnjbsgi/image/upload",
  ];
  for (const u of unchanged) {
    assert.equal(getOptimizedCloudinaryUrl(u, "card"), u);
  }
  assert.equal(getOptimizedCloudinaryUrl("", "card"), "");
  assert.equal(getOptimizedCloudinaryUrl(null, "card"), "");
  assert.equal(getOptimizedCloudinaryUrl(undefined, "card"), "");
});

// 6. Unsupported Cloudinary resource/delivery types or unknown clouds remain unchanged
test("leaves non-image/upload and unknown-cloud Cloudinary URLs unchanged", () => {
  const unsupported = [
    "https://res.cloudinary.com/okcxaese/video/upload/v123/clip.mp4",
    "https://res.cloudinary.com/okcxaese/raw/upload/v123/doc.pdf",
    "https://res.cloudinary.com/okcxaese/image/fetch/https://example.com/a.jpg",
    "https://res.cloudinary.com/othercloud/image/upload/v123/foo.jpg",
  ];
  for (const u of unsupported) {
    assert.equal(getOptimizedCloudinaryUrl(u, "detail"), u);
  }
});

// 7. Already-transformed Cloudinary URLs are NOT double-transformed (idempotent)
test("does not double-transform already-transformed Cloudinary URLs", () => {
  const alreadyOptimized =
    "https://res.cloudinary.com/okcxaese/image/upload/c_limit,w_600/q_auto/f_auto/v1795549894/cyclopes-x-doomsday-black-acid-wash-back.jpg";
  const ogTransformed =
    "https://res.cloudinary.com/okcxaese/image/upload/c_fill,w_1200,h_630,g_auto,f_jpg,q_auto/v1795549894/cyclopes-x-doomsday-black-acid-wash-back.jpg";
  const versionlessTransformed =
    "https://res.cloudinary.com/okcxaese/image/upload/w_800,q_auto/deez-prints/sample.jpg";

  assert.equal(getOptimizedCloudinaryUrl(alreadyOptimized, "detail"), alreadyOptimized);
  assert.equal(getOptimizedCloudinaryUrl(ogTransformed, "card"), ogTransformed);
  assert.equal(getOptimizedCloudinaryUrl(versionlessTransformed, "thumbnail"), versionlessTransformed);
});

// 8. Verify original product URLs & 65-product visibility cleanup in src/data/products.ts remain intact
test("keeps original product URLs untransformed and 65-product visibility cleanup intact", () => {
  const prodSrc = fs.readFileSync(path.resolve("src/data/products.ts"), "utf-8");
  const pStart = prodSrc.indexOf("export const products: Product[] = [");
  const pEnd = prodSrc.indexOf("\n];", pStart);
  const products: any[] = vm.runInNewContext(
    `(${prodSrc.slice(pStart + "export const products: Product[] = ".length, pEnd + 2)})`,
  );

  assert.equal(products.length, 354, "All 354 product records preserved");

  let transformedInData = 0;
  for (const p of products) {
    for (const img of p.images || []) {
      if (typeof img === "string" && img.includes("res.cloudinary.com") && /\/c_limit,w_\d+/.test(img)) {
        transformedInData++;
      }
    }
  }
  assert.equal(transformedInData, 0, "Zero product data URLs mutated with transformations");

  const hStart = prodSrc.indexOf("export const TEMPORARILY_HIDDEN_PRODUCT_IDS: ReadonlySet<string> = new Set([");
  const hEnd = prodSrc.indexOf("]);", hStart);
  const hiddenSet: Set<string> = vm.runInNewContext(
    `new Set(${prodSrc.slice(hStart + "export const TEMPORARILY_HIDDEN_PRODUCT_IDS: ReadonlySet<string> = new Set(".length, hEnd + 1)})`,
  );
  assert.equal(hiddenSet.size, 65, "65 temporarily hidden products preserved");
});

console.log(`\nAll ${passed} Cloudinary delivery unit tests passed!`);
