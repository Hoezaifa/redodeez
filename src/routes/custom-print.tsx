import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState, useEffect } from "react";
import { trackEvent } from "@/lib/analytics";
import {
  Upload,
  X,
  Check,
  ArrowRight,
  ShieldCheck,
  Zap,
  Shirt,
  Sparkles,
  Lock,
  HelpCircle,
  ChevronDown,
} from "lucide-react";
import { products } from "@/data/products";
import { whatsappLink, SITE_URL } from "@/data/site";
import { cn } from "@/lib/utils";
import { SizeChart } from "@/components/shop/SizeChart";

import { useNavigate } from "@tanstack/react-router";
import { useCart } from "@/lib/cart";
import { uploadArtworkToCloudinary } from "@/lib/cloudinary";

export const Route = createFileRoute("/custom-print")({
  head: () => ({
    meta: [
      { title: "Custom Printing — Upload Artwork | Deez Prints" },
      {
        name: "description",
        content:
          "Upload your artwork for custom DTF printing on Regular Tees, Drop Shoulder, Acid Wash, Hoodies, and Sweatshirts. Made in Karachi, delivered nationwide across Pakistan.",
      },
      { property: "og:title", content: "Custom T-Shirt, Hoodie & Sweatshirt Printing Karachi & Pakistan — Deez Prints" },
      {
        property: "og:description",
        content:
          "Upload your artwork for custom DTF printing on Regular Tees, Drop Shoulder, Acid Wash, Hoodies, and Sweatshirts. Made in Karachi, delivered nationwide across Pakistan.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/custom-print` },
      { property: "og:site_name", content: "Deez Prints" },
      { property: "og:image", content: `${SITE_URL}/assets/custom_print_mockup.png` },
      { property: "og:image:secure_url", content: `${SITE_URL}/assets/custom_print_mockup.png` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:type", content: "image/png" },
      { property: "og:image:alt", content: "Custom t-shirt printing service by Deez Prints — upload your artwork for DTF printing on premium cotton tees" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@deez_prints" },
      { name: "twitter:title", content: "Custom T-Shirt Printing Karachi & Pakistan — Deez Prints" },
      {
        name: "twitter:description",
        content:
          "Upload your artwork for custom DTF printing on Regular Tees, Drop Shoulder, Acid Wash, Hoodies, and Sweatshirts. Made in Karachi, delivered nationwide across Pakistan.",
      },
      { name: "twitter:image", content: `${SITE_URL}/assets/custom_print_mockup.png` },
      { name: "twitter:image:alt", content: "Custom t-shirt printing service by Deez Prints — upload your artwork for DTF printing on premium cotton tees" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/custom-print` }],
  }),
  component: CustomPrint,
});

// Thumbnails and dynamic prices from catalog products
const regTeeProduct = products.find((p) => (p.subcategory as string) === "oversized") ?? products[0];
const dropProduct = products.find((p) => p.title.toLowerCase().includes("drop")) ?? products[1];
const acidProduct = products.find((p) => p.subcategory === "acid-wash") ?? products[2];
const regularHoodieProduct = products.find((p) => p.subcategory === "hoodies") ?? products[0];
const acidWashHoodieProduct = products.find((p) => p.subcategory === "acid-wash-hoodies") ?? regularHoodieProduct;

const bases = [
  {
    id: "regular",
    label: "REGULAR TEE",
    subtitle: "180 GSM Premium Cotton",
    isClothing: true,
    image: regTeeProduct.images[0],
  },
  {
    id: "drop-shoulder",
    label: "DROP SHOULDER",
    subtitle: "Oversized Streetwear Cut",
    isClothing: true,
    image: dropProduct.images[0],
  },
  {
    id: "acid-wash",
    label: "ACID WASH",
    subtitle: "Hand-dyed Vintage Finish",
    isClothing: true,
    image: acidProduct.images[0],
  },
  {
    id: "regular-hoodie",
    label: "REGULAR HOODIE",
    subtitle: "350+ GSM Heavyweight Fleece",
    isClothing: true,
    image: regularHoodieProduct.images[0],
  },
  {
    id: "acid-wash-hoodie",
    label: "ACID WASH HOODIE",
    subtitle: "Mineral-Washed Heavyweight Fleece",
    isClothing: true,
    image: acidWashHoodieProduct.images[0],
  },
  {
    id: "sweatshirt",
    label: "SWEATSHIRT",
    subtitle: "350+ GSM Heavyweight Fleece",
    isClothing: true,
    image: regularHoodieProduct.images[0],
  },
];

const dropShoulderSizes = ["S", "M", "L", "XL"];
const regularSizes = ["S", "M", "L", "XL", "XXL"];
const acidWashSizes = ["S", "M", "L"];
const regularHoodieSizes = ["S", "M", "L", "XL"];
const acidWashHoodieSizes = ["M"];
const sweatshirtSizes = ["S", "M", "L", "XL"];
const tapestrySizes = ["Small (50 x 30)", "Large (70 x 50)"];

const regularTeeColorOptions = [
  { id: "black", name: "Black", colorHex: "#0a0a0a" },
  { id: "charcoal", name: "Charcoal", colorHex: "#363636" },
  { id: "white", name: "White", colorHex: "#ffffff" },
  { id: "steel-grey", name: "Steel Grey", colorHex: "#71717a" },
  { id: "navy-blue", name: "Navy Blue", colorHex: "#1e3a8a" },
  { id: "army-green", name: "Army Green", colorHex: "#3f4e38" },
  { id: "red", name: "Red", colorHex: "#dc2626" },
  { id: "beige", name: "Beige", colorHex: "#d6c0b3" },
  { id: "brown", name: "Brown", colorHex: "#5c3d2e" },
];

const dropShoulderColorOptions = [
  { id: "black", name: "Black", colorHex: "#0a0a0a" },
  { id: "white", name: "White", colorHex: "#ffffff" },
  { id: "grey", name: "Grey", colorHex: "#52525b" },
  { id: "red", name: "Red", colorHex: "#dc2626" },
  { id: "blue", name: "Blue", colorHex: "#2563eb" },
  { id: "army-green", name: "Army Green", colorHex: "#3f4e38" },
  { id: "beige", name: "Beige", colorHex: "#d6c0b3" },
  { id: "brown", name: "Brown", colorHex: "#5c3d2e" },
];

const acidWashColorOptions = [
  { id: "black", name: "Black", colorHex: "#0a0a0a" },
  { id: "grey", name: "Grey", colorHex: "#52525b" },
  { id: "maroon", name: "Maroon", colorHex: "#6b1d2f" },
];

interface UploadedFile {
  id: string;
  file: File;
  name: string;
  preview: string;
}

type PrintPlacement = "Front" | "Back" | "Front + Back";

function CustomPrint() {
  const navigate = useNavigate();
  const { add } = useCart();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [base, setBase] = useState(bases[0].id);
  const [color, setColor] = useState(dropShoulderColorOptions[0].name);
  const [hoodieColor, setHoodieColor] = useState("");

  const [clothingSize, setClothingSize] = useState("L");
  const [tapestrySize, setTapestrySize] = useState("Small (50 x 30)");
  const [showSizeChart, setShowSizeChart] = useState(false);

  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [placement, setPlacement] = useState<PrintPlacement>("Front");

  const [notes, setNotes] = useState("");
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    trackEvent.customPrintStarted(base);
  }, []);

  const selectedBase = bases.find((b) => b.id === base)!;
  const isClothing = selectedBase.isClothing;
  const isAcidWash = base === "acid-wash";
  const isDropShoulder = base === "drop-shoulder";
  const isRegularHoodie = base === "regular-hoodie";
  const isAcidWashHoodie = base === "acid-wash-hoodie";
  const isSweatshirt = base === "sweatshirt";
  const isFleece = isRegularHoodie || isAcidWashHoodie || isSweatshirt;
  const maxAllowedFiles = isClothing ? 2 : 1;
  const availableClothingSizes = isAcidWashHoodie
    ? acidWashHoodieSizes
    : isRegularHoodie
      ? regularHoodieSizes
      : isSweatshirt
        ? sweatshirtSizes
        : isAcidWash
          ? acidWashSizes
          : isDropShoulder
            ? dropShoulderSizes
            : regularSizes;
  const availableColors = isAcidWash
    ? acidWashColorOptions
    : isDropShoulder
      ? dropShoulderColorOptions
      : regularTeeColorOptions;
  const resolvedColor = isFleece
    ? hoodieColor.trim() || undefined
    : isClothing
      ? color
      : undefined;
  const currentSize = isClothing ? clothingSize : tapestrySize;
  const placementText = !isClothing
    ? "Wall Print"
    : files.length === 2
      ? "Front + Back"
      : placement;

  function handleSelectBase(newBaseId: string) {
    setBase(newBaseId);
    if (newBaseId === "tapestry" && files.length > 1) {
      setFiles((prev) => prev.slice(0, 1));
    }
    const targetSizes =
      newBaseId === "acid-wash-hoodie"
        ? acidWashHoodieSizes
        : newBaseId === "regular-hoodie"
          ? regularHoodieSizes
          : newBaseId === "sweatshirt"
            ? sweatshirtSizes
            : newBaseId === "acid-wash"
              ? acidWashSizes
              : newBaseId === "drop-shoulder"
                ? dropShoulderSizes
                : regularSizes;

    if (!targetSizes.includes(clothingSize)) {
      setClothingSize(targetSizes[0]);
    }

    if (
      newBaseId !== "regular-hoodie" &&
      newBaseId !== "acid-wash-hoodie" &&
      newBaseId !== "sweatshirt" &&
      newBaseId !== "tapestry"
    ) {
      const targetColors =
        newBaseId === "acid-wash"
          ? acidWashColorOptions
          : newBaseId === "drop-shoulder"
            ? dropShoulderColorOptions
            : regularTeeColorOptions;

      if (!targetColors.some((c) => c.name === color)) {
        setColor(targetColors[0].name);
      }
    }
  }

  function handleFilesAdded(newFilesList: FileList | File[]) {
    const rawArray = Array.from(newFilesList);
    const validArray: File[] = [];

    for (const f of rawArray) {
      if (f.size > 25 * 1024 * 1024) {
        alert(`"${f.name}" exceeds the 25MB file size limit.`);
        continue;
      }
      if (!f.type.startsWith("image/") && !/\.(png|jpe?g|webp|svg)$/i.test(f.name)) {
        alert(`"${f.name}" is not a supported image format. Please upload PNG, JPG, WebP, or SVG.`);
        continue;
      }
      validArray.push(f);
    }

    const availableSlots = maxAllowedFiles - files.length;
    const array = validArray.slice(0, availableSlots);
    if (array.length === 0) return;

    const newUploaded: UploadedFile[] = array.map((file) => ({
      id: Math.random().toString(36).slice(2),
      file,
      name: file.name,
      preview: URL.createObjectURL(file),
    }));

    setFiles((prev) => {
      const updated = [...prev, ...newUploaded].slice(0, maxAllowedFiles);
      if (isClothing && updated.length >= 2) {
        setPlacement("Front + Back");
      }
      return updated;
    });
    trackEvent.uploadStarted(array.length);
  }

  function removeFile(index: number) {
    setFiles((prev) => {
      const next = [...prev];
      URL.revokeObjectURL(next[index].preview);
      next.splice(index, 1);
      return next;
    });
  }

  function resetPlacement() {
    setPlacement("Front");
  }

  async function handlePlaceCustomOrder() {
    if (files.length === 0) {
      alert("Please upload at least 1 artwork file for your custom print.");
      fileInputRef.current?.click();
      return;
    }

    try {
      setIsUploading(true);

      // Upload artwork to Cloudinary
      const frontUrl = await uploadArtworkToCloudinary(files[0].file);
      let backUrl: string | undefined = undefined;
      if (files.length > 1) {
        backUrl = await uploadArtworkToCloudinary(files[1].file);
      }

      // Custom orders are priced manually after artwork review — use 0 as placeholder
      const finalItemPrice = 0;

      // Add custom line item to cart
      add({
        productId: `custom-${selectedBase.id}-${Date.now()}`,
        title: `CUSTOM ${selectedBase.label}`,
        price: finalItemPrice,
        image: frontUrl || files[0].preview,
        size: currentSize,
        color: resolvedColor,
        qty: 1,
        note: notes,
        isCustom: true,
        frontArtworkUrl: frontUrl,
        backArtworkUrl: backUrl,
        placement: placementText,
        blankItem: selectedBase.label,
      });

      // Redirect to checkout
      navigate({ to: "/checkout" });
    } catch (err) {
      console.error("Failed to prepare custom order", err);
      alert("There was an error uploading your artwork. Please try again.");
    } finally {
      setIsUploading(false);
    }
  }

  return (
    <div className="pt-24 sm:pt-32 md:pt-36 pb-20 px-4 sm:px-6 lg:px-8 max-w-[1440px] mx-auto">
      {/* Responsive Grid */}
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Left & Center Main Section */}
        <div className="lg:col-span-7 xl:col-span-7 space-y-8">
          {/* Quick Base Item Selector Bar (Mobile & Desktop synchronized) */}
          <div className="border border-zinc-800/80 bg-zinc-950/90 rounded-xl p-4 space-y-3">
            <label className="block font-mono text-xs font-bold uppercase tracking-wider text-white">
              SELECT CUSTOM BASE ITEM
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {bases.map((b) => {
                const selected = base === b.id;
                return (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => handleSelectBase(b.id)}
                    className={cn(
                      "flex flex-col justify-center px-3 py-2.5 rounded-lg border transition-all text-center cursor-pointer",
                      selected
                        ? "border-primary bg-primary/10 text-white font-bold shadow-sm"
                        : "border-zinc-800 bg-zinc-900/40 text-zinc-400 hover:border-zinc-700 hover:text-white",
                    )}
                  >
                    <span className="font-display font-black text-[11px] uppercase tracking-wider block truncate text-white">
                      {b.label}
                    </span>
                    <span className="text-[9px] text-zinc-400 block truncate font-sans mt-0.5">
                      {b.isClothing ? "Apparel" : "Tapestry"}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Hero Row: Left Title + Middle Artwork Dropzone */}
          <div className="grid md:grid-cols-2 gap-6 items-stretch">
            {/* Hero Left Title Block */}
            <div className="flex flex-col justify-between py-2 space-y-6">
              <div>
                <h1 className="font-display font-black text-4xl sm:text-5xl xl:text-6xl tracking-tight uppercase leading-[0.92] text-white">
                  YOUR DESIGN<span className="text-primary">.</span>
                  <br />
                  OUR PRESS<span className="text-primary">.</span>
                </h1>
                <p className="mt-4 text-xs sm:text-sm text-zinc-400 font-sans leading-relaxed">
                  {isClothing
                    ? "Upload your artwork for custom streetwear tees, hoodies & sweatshirts. Front, back, or double-sided prints."
                    : "Upload high-res artwork for custom HD satin fabric tapestries and wall art hanging pieces."}
                </p>
              </div>

              {/* 4 Feature Badges Row */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-2">
                {[
                  { label: "PREMIUM QUALITY", icon: ShieldCheck },
                  { label: isClothing ? "DURABLE FABRIC" : "SATIN FABRIC", icon: Shirt },
                  { label: "FAST TURNAROUND", icon: Zap },
                  { label: "MADE TO LAST", icon: Sparkles },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-2 text-[10px] font-mono font-bold tracking-wider text-zinc-300"
                  >
                    <span className="grid h-5 w-5 place-items-center rounded-full border border-primary/40 bg-primary/10 text-primary shrink-0">
                      <item.icon className="h-3 w-3" />
                    </span>
                    <span className="whitespace-nowrap">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Middle Artwork Dropzone Card */}
            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                handleFilesAdded(e.dataTransfer.files);
              }}
              className="border border-dashed border-zinc-800/90 bg-zinc-950/80 rounded-xl p-6 sm:p-8 text-center flex flex-col items-center justify-center min-h-[310px] relative"
            >
              {files.length === 0 ? (
                <div className="py-2 flex flex-col items-center">
                  <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-full bg-primary/10 text-primary">
                    <Upload className="h-6 w-6" strokeWidth={2} />
                  </div>
                  <h3 className="font-display font-extrabold text-sm sm:text-base uppercase tracking-wide text-white">
                    DROP YOUR {isClothing ? "ARTWORK" : "TAPESTRY ART"} HERE
                  </h3>
                  <p className="mt-1 text-xs text-zinc-400 font-sans">
                    Upload a file or drag &amp; drop
                  </p>
                  <p className="mt-2 text-[11px] text-zinc-500 font-sans">
                    Supports: PNG, JPG, PDF, AI, PSD (Max 50MB)
                  </p>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="mt-5 bg-primary text-black font-display font-black uppercase text-xs tracking-widest px-8 py-3.5 rounded-md hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer shadow-lg shadow-primary/20"
                  >
                    CHOOSE FILES
                  </button>
                  <div className="mt-4 flex items-center justify-center gap-1.5 text-[11px] text-zinc-500 font-sans">
                    <Lock className="h-3 w-3" />
                    <span>Your files are secure &amp; private</span>
                  </div>
                </div>
              ) : (
                <div className="w-full">
                  <div className="flex items-center justify-between pb-3 mb-4 border-b border-zinc-800">
                    <span className="font-mono text-xs text-zinc-300">
                      Uploaded Artwork ({files.length} / {maxAllowedFiles})
                    </span>
                    {files.length < maxAllowedFiles && (
                      <button
                        type="button"
                        onClick={() => {
                          if (isClothing) setPlacement("Front + Back");
                          fileInputRef.current?.click();
                        }}
                        className="font-mono text-xs text-primary hover:underline cursor-pointer"
                      >
                        + Add 2nd Design
                      </button>
                    )}
                  </div>

                  <div
                    className={cn(
                      "grid gap-3",
                      files.length === 2 ? "grid-cols-2" : "max-w-xs mx-auto",
                    )}
                  >
                    {files.map((fileObj, idx) => (
                      <div
                        key={fileObj.id}
                        className="relative border border-zinc-800 bg-zinc-900/80 rounded-lg p-2.5 flex flex-col items-center"
                      >
                        <div className="relative h-32 w-full flex items-center justify-center overflow-hidden rounded-md bg-zinc-950">
                          <img
                            src={fileObj.preview}
                            alt={fileObj.name}
                            className="h-full w-full object-contain p-2"
                          />
                          <button
                            type="button"
                            aria-label="Remove artwork"
                            onClick={() => removeFile(idx)}
                            className="absolute right-1.5 top-1.5 grid h-6 w-6 place-items-center rounded-full bg-black/80 text-white hover:text-primary transition-colors cursor-pointer"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <p className="mt-2 text-[10px] font-mono text-zinc-400 truncate max-w-full">
                          {isClothing
                            ? files.length === 2
                              ? idx === 0
                                ? "Front Design: "
                                : "Back Design: "
                              : placement === "Front + Back"
                              ? "Front + Back: "
                              : `${placement} Design: `
                            : "Tapestry: "}
                          {fileObj.name}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*,.pdf,.ai,.psd"
                multiple={isClothing}
                className="sr-only"
                onChange={(e) => {
                  if (e.target.files) handleFilesAdded(e.target.files);
                }}
              />
            </div>
          </div>

          {/* PRINT PLACEMENT / TAPESTRY SPECS Card */}
          <div className="border border-zinc-800 bg-zinc-950/80 rounded-xl p-6 space-y-4">
            {isClothing ? (
              <>
                <div className="flex items-center justify-between">
                  <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-white">
                    PRINT PLACEMENT
                  </h3>
                  <button
                    type="button"
                    onClick={resetPlacement}
                    className="text-xs font-mono text-primary hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    Reset
                  </button>
                </div>

                <p className="text-xs text-zinc-400 font-sans">
                  Where should your design be printed?
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <button
                    type="button"
                    onClick={() => setPlacement("Front")}
                    className={cn(
                      "py-3.5 px-3 rounded-lg border text-xs font-mono font-bold flex items-center justify-center gap-2.5 transition-all cursor-pointer",
                      placement === "Front"
                        ? "border-primary bg-primary/10 text-primary shadow-md shadow-primary/10"
                        : "border-zinc-800 bg-zinc-900/40 text-zinc-400 hover:border-zinc-700 hover:text-white",
                    )}
                  >
                    <Shirt className="h-4.5 w-4.5 stroke-[1.75] shrink-0" />
                    <span>FRONT ONLY</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPlacement("Back")}
                    className={cn(
                      "py-3.5 px-3 rounded-lg border text-xs font-mono font-bold flex items-center justify-center gap-2.5 transition-all cursor-pointer",
                      placement === "Back"
                        ? "border-primary bg-primary/10 text-primary shadow-md shadow-primary/10"
                        : "border-zinc-800 bg-zinc-900/40 text-zinc-400 hover:border-zinc-700 hover:text-white",
                    )}
                  >
                    <Shirt className="h-4.5 w-4.5 stroke-[1.75] shrink-0" />
                    <span>BACK ONLY</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPlacement("Front + Back")}
                    className={cn(
                      "py-3.5 px-3 rounded-lg border text-xs font-mono font-bold flex items-center justify-center gap-2.5 transition-all cursor-pointer",
                      placement === "Front + Back"
                        ? "border-primary bg-primary/10 text-primary shadow-md shadow-primary/10"
                        : "border-zinc-800 bg-zinc-900/40 text-zinc-400 hover:border-zinc-700 hover:text-white",
                    )}
                  >
                    <div className="flex items-center -space-x-1.5 shrink-0">
                      <Shirt className="h-4.5 w-4.5 stroke-[1.75]" />
                      <Shirt className="h-4.5 w-4.5 stroke-[1.75] opacity-60" />
                    </div>
                    <span>BOTH (FRONT + BACK)</span>
                  </button>
                </div>

                {placement === "Front + Back" && (
                  <p className="text-[11px] text-zinc-400 font-sans flex items-center gap-2 bg-zinc-900/60 border border-zinc-800/80 rounded-md px-3 py-2">
                    <Sparkles className="h-3.5 w-3.5 text-primary shrink-0" />
                    <span>Double-sided print: upload 2 separate artwork files or 1 design for both sides.</span>
                  </p>
                )}
              </>
            ) : (
              <>
                <div className="flex items-center justify-between">
                  <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-white">
                    TAPESTRY PRINT DETAILS
                  </h3>
                  <span className="text-xs font-mono text-primary bg-primary/10 border border-primary/30 px-2.5 py-0.5 rounded">
                    Wall Hanging
                  </span>
                </div>

                <p className="text-xs text-zinc-400 font-sans leading-relaxed">
                  High-definition single-sided wall print. Seamless edges with hemmed borders for
                  effortless wall mounting.
                </p>

                <div className="p-4 rounded-lg border border-zinc-800 bg-zinc-900/50 flex items-center gap-3">
                  <Sparkles className="h-5 w-5 text-primary shrink-0" />
                  <div>
                    <h4 className="font-display font-bold text-xs uppercase text-white">
                      HD Full Bleed Print
                    </h4>
                    <p className="text-[11px] text-zinc-400 font-sans mt-0.5">
                      Edge-to-edge wall artwork printing on premium satin fabric banner.
                    </p>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* 3 Lower Highlights Cards */}
          <div className="hidden sm:grid sm:grid-cols-3 gap-4">
            {[
              {
                title: "HD PRINTING",
                desc: "High resolution prints with vibrant colors that pop.",
                icon: Sparkles,
              },
              {
                title: isClothing ? "PREMIUM GARMENT" : "SATIN FABRIC",
                desc: isClothing
                  ? "Soft, heavy-grade cotton for long lasting wear."
                  : "Durable wall hanging premium satin fabric.",
                icon: Shirt,
              },
              {
                title: "CUSTOM RUNS",
                desc: "No minimum orders. Print your vision.",
                icon: Zap,
              },
            ].map((item) => (
              <div
                key={item.title}
                className="border border-zinc-800/80 bg-zinc-950/60 rounded-xl p-5 flex flex-col gap-2"
              >
                <div className="grid h-8 w-8 place-items-center rounded-lg border border-primary/40 bg-primary/10 text-primary">
                  <item.icon className="h-4 w-4" />
                </div>
                <h4 className="font-display font-black text-xs uppercase tracking-wider text-white mt-1">
                  {item.title}
                </h4>
                <p className="text-[11px] text-zinc-400 font-sans leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Sidebar Section */}
        <aside className="lg:col-span-5 xl:col-span-5 border border-zinc-800 bg-zinc-950/90 rounded-xl p-6 space-y-6 lg:sticky lg:top-28">
          {/* 1. SELECT BLANK ITEM */}
          <div>
            <label className="block font-mono text-xs font-bold uppercase tracking-wider text-white mb-3">
              1. SELECT BLANK ITEM
            </label>
            <div className="grid gap-2.5">
              {bases.map((b) => {
                const selected = base === b.id;
                return (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => handleSelectBase(b.id)}
                    className={cn(
                      "relative flex items-center justify-between border rounded-lg p-3.5 text-left transition-all cursor-pointer",
                      selected
                        ? "border-primary bg-zinc-900/90 shadow-md shadow-primary/5"
                        : "border-zinc-800/80 bg-zinc-900/30 hover:border-zinc-700 hover:bg-zinc-900/60",
                    )}
                  >
                    <div className="flex-1 min-w-0">
                      <span className="font-display font-black text-xs uppercase tracking-wider text-white block">
                        {b.label}
                      </span>
                      <span className="text-[11px] text-zinc-400 font-sans block truncate mt-0.5">
                        {b.subtitle}
                      </span>
                    </div>

                    {/* Active checkmark badge right */}
                    {selected && (
                      <span className="grid h-5 w-5 place-items-center rounded-full bg-primary text-black shrink-0 ml-3">
                        <Check className="h-3 w-3 stroke-[3]" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. SELECT COLOR (Apparel Only) */}
          {isClothing && (
            <div>
              <label className="block font-mono text-xs font-bold uppercase tracking-wider text-white mb-3">
                {isFleece ? "2. PREFERRED COLOR (OPTIONAL)" : "2. SELECT COLOR"}
              </label>
              {isFleece ? (
                <div className="space-y-1.5">
                  <input
                    type="text"
                    value={hoodieColor}
                    onChange={(e) => setHoodieColor(e.target.value)}
                    placeholder={
                      isAcidWashHoodie
                        ? "E.g., Black, Grey, Maroon (optional)"
                        : "E.g., Black, Charcoal, Navy, Beige (optional)"
                    }
                    className="w-full bg-zinc-900/60 border border-zinc-800 rounded-md px-3 py-2.5 text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-primary"
                  />
                  <p className="text-[11px] text-zinc-500 font-sans">
                    Leave blank if you don't have a specific color preference — we'll confirm available shades on WhatsApp.
                  </p>
                </div>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {availableColors.map((c) => {
                    const selected = color === c.name;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setColor(c.name)}
                        className={cn(
                          "h-9 px-3 rounded-md font-sans text-xs flex items-center gap-2 border transition-all cursor-pointer",
                          selected
                            ? "border-primary bg-zinc-900 text-white font-bold shadow-sm"
                            : "border-zinc-800 bg-zinc-900/40 text-zinc-300 hover:border-zinc-700",
                        )}
                      >
                        <span
                          className="h-3 w-3 rounded-full border border-white/20 shrink-0"
                          style={{ backgroundColor: c.colorHex }}
                        />
                        <span>{c.name}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* SELECT SIZE */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="block font-mono text-xs font-bold uppercase tracking-wider text-white">
                {isClothing ? "3. SELECT SIZE" : "2. SELECT SIZE"}
              </label>
              {isClothing && (
                <button
                  type="button"
                  onClick={() => setShowSizeChart((prev) => !prev)}
                  className="font-mono text-xs text-primary hover:underline flex items-center gap-1 cursor-pointer font-bold tracking-wider"
                >
                  <span>📐 Size Guide</span>
                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 transition-transform duration-200",
                      showSizeChart && "rotate-180"
                    )}
                  />
                </button>
              )}
            </div>

            {isClothing && showSizeChart && (
              <div className="mb-3">
                <SizeChart
                  isDropShoulder={isDropShoulder}
                  isAcidWash={isAcidWash}
                  isHoodie={isRegularHoodie || isSweatshirt}
                  isAcidWashHoodie={isAcidWashHoodie}
                />
              </div>
            )}

            {isClothing ? (
              <div
                className={`grid gap-2 ${
                  availableClothingSizes.length === 1
                    ? "grid-cols-3"
                    : availableClothingSizes.length === 3
                      ? "grid-cols-3"
                      : availableClothingSizes.length === 4
                        ? "grid-cols-4"
                        : "grid-cols-5"
                }`}
              >
                {availableClothingSizes.map((s) => {
                  const selected = clothingSize === s;
                  return (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setClothingSize(s)}
                      className={cn(
                        "h-10 rounded-md font-mono text-xs font-bold border transition-all cursor-pointer",
                        selected
                          ? "bg-primary text-black border-primary shadow-sm"
                          : "border-zinc-800 bg-zinc-900/40 text-zinc-300 hover:border-zinc-700",
                      )}
                    >
                      {s}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                {tapestrySizes.map((ts) => {
                  const selected = tapestrySize === ts;
                  return (
                    <button
                      key={ts}
                      type="button"
                      onClick={() => setTapestrySize(ts)}
                      className={cn(
                        "py-2.5 rounded-md font-mono text-xs font-bold border transition-all text-center cursor-pointer",
                        selected
                          ? "bg-primary text-black border-primary shadow-sm"
                          : "border-zinc-800 bg-zinc-900/40 text-zinc-300 hover:border-zinc-700",
                      )}
                    >
                      {ts}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Optional Print Notes */}
          <div>
            <label className="block font-mono text-xs font-bold uppercase tracking-wider text-white mb-2">
              SPECIAL INSTRUCTIONS / NOTES (OPTIONAL)
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="E.g., print size (A3/A4), placement tweaks, or design adjustments..."
              className="w-full bg-zinc-900/60 border border-zinc-800 rounded-md p-3 text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-primary resize-none h-20"
            />
          </div>

          {/* Place Custom Order CTA Button */}
          <div className="border-t border-zinc-800 pt-5 space-y-3">
            {/* Configuration Summary Badge */}
            <div className="flex flex-wrap items-center justify-between text-xs font-mono border border-zinc-800/80 bg-zinc-900/40 rounded-lg px-3.5 py-2.5 text-zinc-300">
              <span className="text-zinc-400">Configuration:</span>
              <span className="font-bold text-white uppercase">
                {selectedBase.label} • {resolvedColor ? `${resolvedColor} • ` : ""}{currentSize} • {placementText}
              </span>
            </div>

            {/* Pricing notice */}
            <div className="bg-primary/10 border border-primary/30 rounded-lg px-4 py-3 text-center">
              <p className="text-xs sm:text-sm font-sans font-semibold text-primary leading-relaxed">
                {isClothing
                  ? "Your custom apparel order price will be calculated based on your design and sent to you on WhatsApp within one hour of placing your order."
                  : "Custom tapestry printing has a flat rate regardless of the design. Order details will be confirmed on WhatsApp within one hour of placing your order."}
              </p>
            </div>

            <button
              type="button"
              disabled={isUploading}
              onClick={handlePlaceCustomOrder}
              className="w-full bg-primary text-black font-display font-black uppercase text-xs tracking-wider py-4 px-4 rounded-lg flex items-center justify-center gap-2 transition-all hover:brightness-110 active:scale-[0.98] cursor-pointer shadow-lg shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isUploading ? (
                <>
                  <div className="h-4 w-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                  <span>UPLOADING ARTWORK & PREPARING ORDER...</span>
                </>
              ) : (
                <>
                  <span>PLACE CUSTOM ORDER</span>
                  <ArrowRight className="h-4 w-4 stroke-[2.5]" />
                </>
              )}
            </button>

            <div className="flex items-center justify-center gap-1.5 text-xs font-sans text-zinc-400 hover:text-white transition-colors cursor-pointer pt-1">
              <HelpCircle className="h-3.5 w-3.5" />
              <a
                href={whatsappLink("Hi Deez Prints! I have a question about custom printing.")}
                target="_blank"
                rel="noreferrer"
              >
                Need help? Contact us on WhatsApp
              </a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
