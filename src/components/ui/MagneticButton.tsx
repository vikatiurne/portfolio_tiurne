"use client";

import type { PointerEvent, ReactNode } from "react";
import { motion, useReducedMotion, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

type MagneticButtonProps = {
  href: string;
  children: ReactNode;
  className?: string;
  target?: string;
  rel?: string;
  ariaLabel?: string;
};

const springConfig = { stiffness: 240, damping: 18, mass: 0.4 };

export function MagneticButton({
  href,
  children,
  className,
  target,
  rel,
  ariaLabel,
}: MagneticButtonProps) {
  const reduceMotion = useReducedMotion();
  const x = useSpring(0, springConfig);
  const y = useSpring(0, springConfig);

  const handlePointerMove = (event: PointerEvent<HTMLSpanElement>) => {
    if (reduceMotion) return;

    const bounds = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - (bounds.left + bounds.width / 2)) * 0.25);
    y.set((event.clientY - (bounds.top + bounds.height / 2)) * 0.25);
  };

  const resetPosition = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <span
      className="group relative isolate inline-flex"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPosition}
      onBlur={resetPosition}
    >
      <span className="absolute inset-0 -z-10 rounded-full bg-blue-500/30 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100" />

      <motion.a
        href={href}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        style={{ x, y }}
        className={cn(
          "relative z-10 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-zinc-50 px-6 text-sm font-semibold text-zinc-950 will-change-transform transition-colors duration-300 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          className,
        )}
      >
        {children}
      </motion.a>
    </span>
  );
}
