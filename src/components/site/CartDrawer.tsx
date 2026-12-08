import { AnimatePresence, motion } from "motion/react";
import { Link } from "@tanstack/react-router";
import { X, Minus, Plus } from "lucide-react";
import { useMemo } from "react";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import { site } from "@/data/site";
import { products, isStorefrontVisibleProduct } from "@/data/products";
import { calculateShipping } from "@/lib/shipping";
import { getOptimizedCloudinaryUrl } from "@/lib/cloudinaryDelivery";

export function CartDrawer() {
  const { drawerOpen, setDrawerOpen, lines, setQty, remove, add, subtotal, discount, discountLabel } = useCart();

  // "Complete the look" — random products with images, not already in cart
  const suggestions = useMemo(() => {
    const cartIds = new Set(lines.map((l) => l.productId));
    return products
      .filter((p) => isStorefrontVisibleProduct(p) && p.images.length > 0 && !cartIds.has(p.id))
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
  }, [lines]);

  const hasMugInCart = useMemo(
    () => lines.some((l) => l.productId.startsWith("mug-") || l.title.toLowerCase().includes("mug")),
    [lines]
  );

  const shippingQuote = useMemo(
    () => calculateShipping(lines, "karachi", subtotal),
    [lines, subtotal]
  );



  return (
    <AnimatePresence>
      {drawerOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 z-60 bg-background/70 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="fixed right-0 top-0 z-70 flex h-full w-full max-w-md flex-col border-l border-border bg-surface"
          >
            <div className="flex items-center justify-between border-b border-border px-5 py-5">
              <p className="label-mono">Your bag ({lines.length})</p>
              <button type="button" aria-label="Close cart" onClick={() => setDrawerOpen(false)}>
                <X className="h-5 w-5" />
              </button>
            </div>

            {lines.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-5 px-8 text-center">
                <p className="display-md">Bag&apos;s empty</p>
                <Link
                  to="/collections"
                  onClick={() => setDrawerOpen(false)}
                  className="bg-primary px-6 py-3 label-mono text-primary-foreground"
                >
                  Shop all
                </Link>
              </div>
            ) : (
              <>
                {/* Shipping info */}
                <div className="border-b border-border px-5 py-3 bg-surface/50">
                  {hasMugInCart ? (
                    <div className="space-y-0.5">
                      <p className="text-xs text-amber-300 font-bold flex items-center gap-1.5">
                        <span>📍</span> Karachi Delivery Only (Contains Ceramic Mugs)
                      </p>
                      <p className="text-[11px] text-muted-foreground">
                        Ceramic drinkware delivered exclusively in Karachi (Rs. {shippingQuote.karachiBaseFee}). {shippingQuote.isFreeKarachi && <span className="text-emerald-400 font-bold">Free Karachi delivery unlocked!</span>}
                      </p>
                    </div>
                  ) : shippingQuote.isFreeKarachi ? (
                    <div className="space-y-0.5">
                      <p className="text-xs text-emerald-400 font-bold">
                        🎉 Karachi orders qualify for FREE delivery!
                      </p>
                      <p className="text-[11px] text-muted-foreground">
                        Nationwide Pakistan: <span className="text-primary font-semibold">Rs. {shippingQuote.nationwideBaseFee}</span>
                      </p>
                    </div>
                  ) : (
                    <p className="text-xs text-muted-foreground">
                      Shipping: <span className="text-primary font-semibold">Karachi Rs. {shippingQuote.karachiBaseFee}</span> · <span className="text-primary font-semibold">Nationwide Rs. {shippingQuote.nationwideBaseFee}</span> <span className="text-[11px] block text-foreground/80 mt-0.5">Free Karachi delivery on orders Rs. {site.freeShippingThreshold.toLocaleString()}+</span>
                    </p>
                  )}
                </div>

                <div className="flex-1 overflow-y-auto">
                  {/* Cart items */}
                  {lines.map((l) => (
                    <div key={l.id} className="flex gap-4 border-b border-border p-5">
                      <div className="h-28 w-22 shrink-0 overflow-hidden bg-elevated">
                        {l.image && (
                          <img
                            src={getOptimizedCloudinaryUrl(l.image, "card")}
                            alt={l.title}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover"
                          />
                        )}
                      </div>
                      <div className="flex min-w-0 flex-1 flex-col">
                        <p className="font-sans text-xs sm:text-sm font-bold uppercase leading-snug break-words">
                          {l.title}
                        </p>
                        <p className="label-mono mt-1 text-muted-foreground">
                          {[l.size, l.color].filter(Boolean).join(" / ") || "One size"}
                        </p>
                        {(l.productId.startsWith("mug-") || l.title.toLowerCase().includes("mug")) && (
                          <span className="mt-1.5 inline-block self-start text-[10px] font-mono font-bold text-amber-400 bg-amber-500/10 border border-amber-500/30 px-1.5 py-0.5 rounded">
                            Karachi Delivery Only
                          </span>
                        )}
                        {l.note && <p className="mt-1 text-xs text-muted-foreground">{l.note}</p>}
                        <div className="mt-auto flex items-center justify-between pt-3">
                          <div className="flex items-center border border-border">
                            <button
                              type="button"
                              aria-label="Decrease quantity"
                              onClick={() => setQty(l.id, l.qty - 1)}
                              className="px-2 py-1.5 hover:text-primary active:scale-90 transition-transform"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <motion.span
                              key={l.qty}
                              initial={{ scale: 0.7, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              transition={{ duration: 0.15 }}
                              className="w-7 text-center font-mono text-xs"
                            >
                              {l.qty}
                            </motion.span>
                            <button
                              type="button"
                              aria-label="Increase quantity"
                              onClick={() => setQty(l.id, l.qty + 1)}
                              className="px-2 py-1.5 hover:text-primary active:scale-90 transition-transform"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <p className="label-mono">{formatPrice(l.price * l.qty)}</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        aria-label="Remove item"
                        onClick={() => remove(l.id)}
                        className="self-start text-muted-foreground hover:text-primary active:scale-90 transition-transform"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ))}

                  {/* Complete the look */}
                  {suggestions.length > 0 && (
                    <div className="border-b border-border px-5 py-5">
                      <p className="label-mono text-muted-foreground">Complete the look</p>
                      <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
                        {suggestions.map((p) => (
                          <div key={p.id} className="flex w-[140px] shrink-0 flex-col">
                            <Link
                              to="/products/$productId"
                              params={{ productId: p.id }}
                              onClick={() => setDrawerOpen(false)}
                              className="aspect-[4/5] overflow-hidden bg-elevated"
                            >
                              <img
                                src={getOptimizedCloudinaryUrl(p.images[0], "card")}
                                alt={p.title}
                                loading="lazy"
                                decoding="async"
                                className="h-full w-full object-cover img-zoom"
                              />
                            </Link>
                            <p className="mt-2 text-xs font-semibold uppercase leading-snug break-words">
                              {p.title}
                            </p>
                            <div className="mt-1 flex items-center justify-between">
                              <span className="label-mono text-muted-foreground text-[10px]">
                                {formatPrice(p.price)}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  add({
                                    productId: p.id,
                                    title: p.title,
                                    price: p.price,
                                    image: p.images[0],
                                    size: "M",
                                    qty: 1,
                                  })
                                }
                                className="label-mono text-[10px] text-primary hover:underline"
                              >
                                + Add
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Footer */}
                <div className="border-t border-border p-5">
                  <div className="flex items-center justify-between">
                    <span className="label-mono text-muted-foreground">Subtotal</span>
                    <span className="font-display text-lg font-extrabold">
                      {formatPrice(subtotal)}
                    </span>
                  </div>
                  {discount > 0 && (
                    <div className="flex items-center justify-between text-emerald-400 mt-2 text-xs">
                      <span className="font-mono font-medium">{discountLabel}</span>
                      <span className="font-mono font-bold">-Rs. {discount.toLocaleString()}</span>
                    </div>
                  )}
                  {discount > 0 && (
                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-border/40">
                      <span className="label-mono text-xs">Total (excl. delivery)</span>
                      <span className="font-display text-xl font-extrabold text-foreground">
                        {formatPrice(Math.max(0, subtotal - discount))}
                      </span>
                    </div>
                  )}
                  <p className="label-mono mt-2 text-muted-foreground text-xs">
                    {hasMugInCart
                      ? shippingQuote.isFreeKarachi
                        ? "Karachi: FREE Delivery"
                        : `Karachi Rs. ${shippingQuote.karachiBaseFee}`
                      : shippingQuote.isFreeKarachi
                      ? `Karachi FREE · Nationwide Rs. ${shippingQuote.nationwideBaseFee}`
                      : `Karachi Rs. ${shippingQuote.karachiBaseFee} · Nationwide Rs. ${shippingQuote.nationwideBaseFee}`}
                  </p>
                  <div className="mt-5 grid gap-2">
                    <Link
                      to="/checkout"
                      onClick={() => setDrawerOpen(false)}
                      className="bg-primary py-4 text-center label-mono text-primary-foreground transition-colors hover:bg-foreground hover:text-background"
                    >
                      Checkout
                    </Link>
                    <Link
                      to="/cart"
                      onClick={() => setDrawerOpen(false)}
                      className="border border-border-strong py-4 text-center label-mono hover:border-primary hover:text-primary"
                    >
                      View bag
                    </Link>
                  </div>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
