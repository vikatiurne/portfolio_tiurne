"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  type ReactNode,
} from "react";
import Lenis from "lenis";

type SmoothScrollContextValue = {
  scrollToTop: () => void;
  lockScroll: () => void;
  unlockScroll: () => void;
};

const SmoothScrollContext = createContext<SmoothScrollContextValue | null>(null);

export function useSmoothScroll() {
  const context = useContext(SmoothScrollContext);

  if (!context) {
    throw new Error("useSmoothScroll must be used within SmoothScroll");
  }

  return context;
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const lockCountRef = useRef(0);

  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      anchors: true,
      stopInertiaOnNavigate: true,
      wheelMultiplier: 0.9,
    });

    lenisRef.current = lenis;

    if (lockCountRef.current > 0) {
      lenis.stop();
    }

    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToTop = useCallback(() => {
    lenisRef.current?.scrollTo(0, { immediate: true, force: true });
  }, []);

  const lockScroll = useCallback(() => {
    lockCountRef.current += 1;
    lenisRef.current?.stop();
  }, []);

  const unlockScroll = useCallback(() => {
    lockCountRef.current = Math.max(0, lockCountRef.current - 1);

    if (lockCountRef.current === 0) {
      lenisRef.current?.start();
    }
  }, []);

  const value = useMemo(
    () => ({ scrollToTop, lockScroll, unlockScroll }),
    [scrollToTop, lockScroll, unlockScroll],
  );

  return (
    <SmoothScrollContext.Provider value={value}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
