"use client";

import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import { EASE } from "@/constants/animation";

export function AnimatedNumber({
  value,
  duration = 1.8,
}: {
  value: number;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const reduceMotion = useReducedMotion();
  const count = useMotionValue(0);
  const formatted = useTransform(count, (latest) =>
    Math.round(latest).toLocaleString("en-US"),
  );

  useEffect(() => {
    if (!isInView) {
      return;
    }

    if (reduceMotion) {
      count.set(value);
      return;
    }

    const controls = animate(count, value, { duration, ease: EASE });

    return () => controls.stop();
  }, [count, duration, isInView, reduceMotion, value]);

  return <motion.span ref={ref}>{formatted}</motion.span>;
}
