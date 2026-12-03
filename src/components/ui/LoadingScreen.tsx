"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { EASE } from "@/constants/animation";

const STORAGE_KEY = "portfolio-visited";

function shouldShowLoading(): boolean {
  if (typeof window === "undefined") return false;
  try {
    if (sessionStorage.getItem(STORAGE_KEY)) return false;
    sessionStorage.setItem(STORAGE_KEY, "1");
    return true;
  } catch {
    return false;
  }
}

export function LoadingScreen() {
  const t = useTranslations("Loading");
  const reduceMotion = useReducedMotion();
  const [show, setShow] = useState(shouldShowLoading);

  useEffect(() => {
    if (!show) return;
    const timer = window.setTimeout(() => setShow(false), 1400);
    return () => window.clearTimeout(timer);
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.4, ease: EASE }}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-[var(--background)]"
        >
          <div className="flex flex-col items-center gap-4">
            <div className="flex size-12 items-center justify-center rounded-xl bg-[var(--accent)] font-mono text-sm font-semibold text-[var(--accent-foreground)]">
              VT
            </div>
            <p className="font-mono text-[11px] text-[var(--muted)]">{t("label")}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
