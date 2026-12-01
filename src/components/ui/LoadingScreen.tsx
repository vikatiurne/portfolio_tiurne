"use client";

import {
  useEffect,
  useLayoutEffect,
  useState,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { EASE } from "@/constants/animation";

const STORAGE_KEY = "portfolio-visited";
const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

export function LoadingScreen() {
  const t = useTranslations("Loading");
  const [isVisible, setIsVisible] = useState(true);

  useIsomorphicLayoutEffect(() => {
    let visited = false;

    try {
      visited = sessionStorage.getItem(STORAGE_KEY) === "true";
    } catch {
      visited = false;
    }

    if (visited) {
      setIsVisible(false);
      return;
    }

    const timer = setTimeout(() => {
      try {
        sessionStorage.setItem(STORAGE_KEY, "true");
      } catch {}

      setIsVisible(false);
    }, 1400);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          data-loading-screen
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center gap-6 bg-background"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="relative flex size-20 items-center justify-center rounded-full border border-white/10 bg-white/5 backdrop-blur-xl"
          >
            <span className="size-3 rounded-full bg-blue-500 shadow-[0_0_18px_rgba(59,130,246,0.9)]" />
            <motion.span
              animate={{ scale: [1, 1.3, 1], opacity: [0.6, 0, 0.6] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: EASE }}
              className="absolute inset-0 rounded-full border border-blue-500/30"
            />
          </motion.div>

          <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-zinc-500">
            {t("label")}
          </p>

          <div className="h-px w-40 overflow-hidden bg-white/10">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 1.4, ease: EASE }}
              className="h-full bg-gradient-to-r from-blue-500 to-violet-500"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
