import { useState, useCallback, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import doomsdayCollectionDropImg from "@/assets/doomsday-collection-drop.jpg";

const DOOMSDAY_POPUP_SEEN_KEY = "dp_doomsday_popup_seen";

export function DoomsdayCollectionPopup() {
  const [open, setOpen] = useState(false);

  const dismiss = useCallback(() => {
    setOpen(false);
    try {
      sessionStorage.setItem(DOOMSDAY_POPUP_SEEN_KEY, "1");
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
  }, []);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(DOOMSDAY_POPUP_SEEN_KEY)) {
        return;
      }
      if (window.location.pathname.startsWith("/doomsday")) {
        sessionStorage.setItem(DOOMSDAY_POPUP_SEEN_KEY, "1");
        return;
      }
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }

    const timer = window.setTimeout(() => {
      try {
        sessionStorage.setItem(DOOMSDAY_POPUP_SEEN_KEY, "1");
      } catch {
        // Ignore storage errors
      }
      setOpen(true);
    }, 800);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, dismiss]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Doctor Doom Doomsday Collection"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={dismiss}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[520px]"
          >
            <button
              type="button"
              onClick={dismiss}
              aria-label="Close Doomsday Collection popup"
              className="absolute -top-3 -right-3 z-10 grid h-8 w-8 place-items-center rounded-full border border-white/25 bg-black/90 text-white shadow-lg transition-colors hover:border-white hover:bg-black cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <Link
              to="/doomsday"
              onClick={dismiss}
              aria-label="Explore the full Doctor Doom Doomsday Collection"
              className="group block w-full overflow-hidden rounded-xl border border-white/20 shadow-2xl cursor-pointer transition-all duration-300 hover:border-white/40 hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <img
                src={doomsdayCollectionDropImg}
                alt="Doctor Doom Doomsday Collection — Explore the full drop"
                width={1024}
                height={768}
                decoding="async"
                className="block w-full h-auto transition-transform duration-300 ease-out sm:group-hover:scale-[1.01]"
              />
            </Link>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
