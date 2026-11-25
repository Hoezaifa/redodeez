import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { getProducts, type Product } from "@/data/products";
import { SITE_URL, toOgImageUrl } from "@/data/site";
import { InfiniteProductGrid } from "@/components/shop/InfiniteProductGrid";
import { SectionHeading } from "@/components/shop/ProductRow";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/structuredData";
import { collectionMeta } from "@/lib/seoMeta";
import { cn } from "@/lib/utils";

const ONE_PIECE_PRODUCT_IDS = [
  // Drop Shoulder
  "dp-drop-shoulder-zoro-2",
  "dp-drop-shoulder-zoro",
  "dp-drop-shoulder-luffy-2",
  "dp-drop-shoulder-luffy-1",
  "dp-drop-shoulder-luffy-3",
  "dp-drop-shoulder-ace",
  // Acid Wash
  "dp-acid-wash-zoro-1",
  "dp-acid-wash-zoro-2",
  "dp-acid-wash-luffy-1",
  "dp-acid-wash-luffy-2",
  "dp-acid-wash-luffy-3",
  "dp-acid-wash-luffy-4",
  "dp-acid-wash-zoro-3",
] as const;

type OnePieceFilter = "all" | "drop-shoulder" | "acid-wash";

const FILTER_OPTIONS: ReadonlyArray<{ id: OnePieceFilter; label: string }> = [
  { id: "all", label: "All" },
  { id: "drop-shoulder", label: "Drop Shoulder" },
  { id: "acid-wash", label: "Acid Wash" },
];

export const Route = createFileRoute("/collections/one-piece")({
  loader: async () => {
    const allProducts = await getProducts();
    const byId = new Map<string, Product>(allProducts.map((p) => [p.id, p]));
    const products = ONE_PIECE_PRODUCT_IDS.map((id) => byId.get(id)).filter(
      (p): p is Product =>
        p !== undefined && (p.subcategory === "drop-shoulder" || p.subcategory === "acid-wash"),
    );

    return { products };
  },
  head: ({ loaderData }) => {
    const url = `${SITE_URL}/collections/one-piece`;
    const { title, description } = collectionMeta(
      "one-piece",
      "One Piece Collection",
      "Explore the collection.",
    );
    const ogImgUrl = toOgImageUrl(loaderData?.products?.[0]?.images?.[0]);

    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: url },
        { property: "og:site_name", content: "Deez Prints" },
        { property: "og:image", content: ogImgUrl },
        { property: "og:image:secure_url", content: ogImgUrl },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { property: "og:image:type", content: "image/jpeg" },
        { property: "og:image:alt", content: "One Piece Collection — Deez Prints" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:site", content: "@deez_prints" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
        { name: "twitter:image", content: ogImgUrl },
        { name: "twitter:image:alt", content: "One Piece Collection — Deez Prints" },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: OnePieceCollectionPage,
});

function OnePieceCollectionPage() {
  const { products } = Route.useLoaderData();
  const [filter, setFilter] = useState<OnePieceFilter>("all");

  const filteredProducts = useMemo(() => {
    if (filter === "all") return products;
    return products.filter((p) => p.subcategory === filter);
  }, [products, filter]);

  return (
    <div className="edge pt-14 pb-6 md:pt-16 md:pb-10">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Shop", url: "/collections" },
          { name: "One Piece Collection", url: "/collections/one-piece" },
        ])}
      />
      <nav aria-label="Breadcrumb" className="label-mono text-[10px] md:text-xs text-muted-foreground">
        <Link to="/" className="hover:text-primary">
          Home
        </Link>{" "}
        /{" "}
        <Link to="/collections" className="hover:text-primary">
          Shop
        </Link>{" "}
        / <span className="text-foreground">One Piece Collection</span>
      </nav>

      <div className="mt-1.5 md:mt-3">
        <SectionHeading
          eyebrow={`${filteredProducts.length} pieces`}
          title="ONE PIECE COLLECTION"
          sub="Explore the collection."
        />
      </div>

      {/* Filters — sticky */}
      <div className="sticky top-0 z-30 -mx-5 mt-2 md:mt-5 bg-background/95 px-5 backdrop-blur-md md:-mx-10 md:px-10 xl:-mx-14 xl:px-14">
        <div className="flex flex-wrap items-center gap-2 border-y border-border py-2.5 md:py-3">
          {FILTER_OPTIONS.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => setFilter(option.id)}
              aria-pressed={filter === option.id}
              className={cn(
                "chip-glow px-4 py-2 label-mono cursor-pointer",
                filter === option.id
                  ? "bg-primary text-primary-foreground chip-glow-active"
                  : "border border-border hover:border-primary hover:text-primary",
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <InfiniteProductGrid products={filteredProducts} showAvailability />
    </div>
  );
}
