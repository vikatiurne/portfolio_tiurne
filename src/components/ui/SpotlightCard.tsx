"use client";

import { useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type SpotlightCardProps = {
  children: ReactNode;
  className?: string;
};

export function SpotlightCard({ children, className }: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const bounds = cardRef.current?.getBoundingClientRect();
    if (!bounds) return;

    setPosition({
      x: event.clientX - bounds.left,
      y: event.clientY - bounds.top,
    });
  };

  const spotlightStyle = {
    "--mouse-x": `${position.x}px`,
    "--mouse-y": `${position.y}px`,
  } as CSSProperties;

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={cn("group/spotlight relative rounded-3xl", className)}
    >
      <div
        aria-hidden
        style={spotlightStyle}
        className="spotlight-glow pointer-events-none absolute inset-0 z-20 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/spotlight:opacity-100"
      />
      {children}
    </div>
  );
}
