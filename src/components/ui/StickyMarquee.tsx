"use client";

import { useTranslations } from "next-intl";
import { TechIcon } from "@/components/ui/TechIcon";
import { ThemeSwitcher } from "@/components/ui/ThemeSwitcher";
import { techStack } from "@/data/tech-stack";

function MarqueeItems({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="flex shrink-0 items-center gap-6 pr-6" aria-hidden={hidden}>
      {techStack.map((item) => (
        <span
          key={`${item.name}-${hidden ? "dup" : "main"}`}
          className="inline-flex shrink-0 items-center gap-2 font-mono text-[11px] text-[var(--muted)]"
        >
          <TechIcon name={item.icon} className="size-3.5 text-[var(--muted)]" />
          <span>{item.name}</span>
        </span>
      ))}
    </div>
  );
}

export function StickyMarquee() {
  const t = useTranslations("TechStack");

  return (
    <div className="sticky top-0 z-50 border-b border-[var(--surface-border)] bg-[var(--header-bg)] backdrop-blur-md">
      <div className="mx-auto flex h-11 max-w-6xl items-center px-4">
        <div className="shrink-0 border-r border-[var(--surface-border)] pr-3">
          <ThemeSwitcher />
        </div>
        <div
          aria-label={t("marqueeLabel")}
          className="relative min-w-0 flex-1 overflow-hidden pl-3 [mask-image:linear-gradient(to_right,transparent,black_24px,black_calc(100%-24px),transparent)]"
        >
          <div className="marquee-css flex w-max">
            <MarqueeItems />
            <MarqueeItems hidden />
          </div>
        </div>
      </div>
    </div>
  );
}
