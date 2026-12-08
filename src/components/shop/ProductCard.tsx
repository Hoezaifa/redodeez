import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Heart, ShoppingCart } from "lucide-react";
import type { Product } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { useCart } from "@/lib/cart";
import { cn, getProductImageAlt } from "@/lib/utils";
import { getOptimizedCloudinaryUrl } from "@/lib/cloudinaryDelivery";

export function ProductCard({
  product,
  index = 0,
  isComingSoon = false,
  imageAspect = "portrait",
  showAvailability = false,
}: {
  product: Product;
  index?: number;
  isComingSoon?: boolean;
  imageAspect?: "portrait" | "square";
  showAvailability?: boolean;
}) {
  const { add, wishlist, toggleWish } = useCart();
  const [loadHoverImage, setLoadHoverImage] = useState(false);
  const wished = wishlist.includes(product.id);
  const primary = product.images[0];
  const alt = product.images[1] ?? primary;
  const primarySrc = primary ? getOptimizedCloudinaryUrl(primary, "card") : "";
  const altSrc = alt !== primary ? getOptimizedCloudinaryUrl(alt, "card") : "";
  const isMug = product.subcategory === "mugs" || product.category === "accessories";
  const isNew = !isComingSoon && !isMug && index < 4;

  const subcategoryLabel = product.subcategory.replace(/-/g, " ").toUpperCase();

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    add({
      productId: product.id,
      title: product.title,
      price: product.price,
      image: primary,
      size: isMug ? "Standard 11oz" : "M",
      qty: 1,
    });
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-6% 0px" }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.05, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex flex-col overflow-hidden rounded-lg border border-neutral-800/80 bg-[#121214] transition-all duration-300 hover:border-neutral-700 hover:shadow-xl h-full"
    >
      {/* Image Container — 3:4 portrait by default, or 1:1 square when specified */}
      <div
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse" && alt !== primary) {
            setLoadHoverImage(true);
          }
        }}
        className={cn(
          "relative w-full overflow-hidden bg-neutral-900",
          imageAspect === "square" ? "aspect-square" : "aspect-[3/4]",
        )}
      >
        <Link
          to="/products/$productId"
          params={{ productId: product.id }}
          className="relative block h-full w-full"
        >
          {primary ? (
            <>
              <img
                src={primarySrc}
                alt={getProductImageAlt(product, primary, 0, product.images.length)}
                width={500}
                height={imageAspect === "square" ? 500 : 667}
                loading="lazy"
                decoding="async"
                className={cn(
                  "absolute inset-0 h-full w-full object-cover object-center img-zoom pointer-events-none",
                  alt !== primary && loadHoverImage && "group-hover:opacity-0",
                )}
              />
              {alt !== primary && loadHoverImage && (
                <img
                  src={altSrc}
                  alt={getProductImageAlt(product, alt, 1, product.images.length)}
                  width={500}
                  height={imageAspect === "square" ? 500 : 667}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover object-center opacity-0 group-hover:opacity-100 img-zoom pointer-events-none"
                />
              )}
            </>
          ) : (
            <div className="absolute inset-0 grid place-items-center bg-neutral-900">
              <span className="label-mono text-muted-foreground text-xs uppercase tracking-wider">
                Studio shot soon
              </span>
            </div>
          )}

          {/* Badges Top-Left */}
          {isComingSoon ? (
            <div className="absolute left-2 top-2 sm:left-2.5 sm:top-2.5 flex flex-col items-start gap-1 z-10 pointer-events-none">
              <span className="bg-amber-500 px-2 py-0.5 label-mono text-black text-[10px] font-black uppercase tracking-wider shadow-sm">
                Preview
              </span>
            </div>
          ) : isMug ? (
            <div className="absolute left-2 top-2 sm:left-2.5 sm:top-2.5 flex flex-col items-start gap-1 z-10 pointer-events-none">
              <span className="bg-amber-500 text-black px-2 py-0.5 label-mono text-[10px] font-black uppercase tracking-wider shadow-sm">
                Karachi Only
              </span>
            </div>
          ) : isNew ? (
            <div className="absolute left-2 top-2 sm:left-2.5 sm:top-2.5 flex flex-col items-start gap-1 z-10 pointer-events-none">
              <span className="bg-[#FF4D00] px-2 py-0.5 label-mono text-white text-[10px] font-black uppercase tracking-wider shadow-sm">
                New
              </span>
            </div>
          ) : null}
        </Link>

        {/* Wishlist Button Top-Right */}
        <button
          type="button"
          aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
          onClick={() => toggleWish(product.id)}
          className="absolute right-2 top-2 sm:right-2.5 sm:top-2.5 z-10 grid h-7.5 w-7.5 sm:h-8 sm:w-8 place-items-center bg-black/70 hover:bg-black/90 backdrop-blur-md border border-white/10 text-white transition-all active:scale-90"
        >
          <Heart
            className={cn(
              "h-3.5 w-3.5 sm:h-4 sm:w-4 transition-transform active:scale-125",
              wished && "fill-primary text-primary stroke-primary",
            )}
          />
        </button>
      </div>

      {/* Details Container Bottom — Compact on mobile so product image dominates */}
      <div className="flex flex-col gap-0 sm:gap-0.5 px-2 py-1.5 sm:px-3 sm:py-2.5 bg-[#0a0a0c] border-t border-neutral-800/80 text-left flex-1 justify-between">
        <div className="flex flex-col gap-0.5">
          <div className="flex items-center justify-between gap-2">
            <p className="label-mono text-[8.5px] sm:text-[10px] font-extrabold text-primary uppercase tracking-wider sm:tracking-widest leading-none">
              {subcategoryLabel}
            </p>
            {showAvailability && !isComingSoon && (
              <span className="label-mono text-[8px] sm:text-[9.5px] font-bold text-emerald-400 uppercase tracking-wider leading-none shrink-0">
                In Stock
              </span>
            )}
          </div>

          <Link
            to="/products/$productId"
            params={{ productId: product.id }}
            className="font-sans text-[11px] sm:text-sm font-black uppercase leading-[1.18] sm:leading-snug tracking-tight text-white line-clamp-2 sm:min-h-[2.65em] hover:text-primary transition-colors"
          >
            {product.title}
          </Link>
        </div>

        {/* Price row — or Coming Soon status */}
        {isComingSoon ? (
          <div className="flex items-center justify-between mt-1 sm:mt-1.5">
            <span className="font-mono text-[11px] sm:text-xs text-neutral-400 uppercase tracking-wide leading-none">
              {product.subcategory === "tapestries"
                ? `Est. ${formatPrice(product.price)}`
                : formatPrice(product.price)}
            </span>
            <span className="text-[8.5px] sm:text-[10px] font-mono uppercase tracking-wider text-amber-400 bg-amber-500/10 border border-amber-500/30 px-1.5 py-0.5 rounded font-bold leading-none">
              Drop Soon
            </span>
          </div>
        ) : (
          <div className="flex items-center justify-between mt-1 sm:mt-1.5">
            <p className="font-sans font-bold text-[11.5px] sm:text-sm text-primary tracking-tight leading-none">
              {product.subcategory === "tapestries"
                ? `From ${formatPrice(product.price)}`
                : formatPrice(product.price)}
            </p>

            <button
              type="button"
              aria-label="Quick Add to Cart"
              onClick={handleQuickAdd}
              className="grid h-6 w-6 sm:h-8 sm:w-8 place-items-center border border-primary/40 bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all active:scale-90 shadow-sm"
            >
              <ShoppingCart className="h-3 w-3 sm:h-3.5 sm:w-3.5 stroke-[2]" />
            </button>
          </div>
        )}
      </div>
    </motion.article>
  );
}
