"use client";

import { useLocale, useTranslations } from "next-intl";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";

type LanguageSwitcherProps = {
  className?: string;
};

export function LanguageSwitcher({ className }: LanguageSwitcherProps) {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const { scrollToTop } = useSmoothScroll();
  const t = useTranslations("Navbar");

  const changeLocale = (nextLocale: (typeof routing.locales)[number]) => {
    if (nextLocale === locale) return;
    scrollToTop();
    router.replace(pathname, { locale: nextLocale, scroll: false });
  };

  return (
    <div
      role="group"
      aria-label={t("language")}
      className={cn(
        "inline-flex w-[76px] shrink-0 items-center justify-center gap-0.5 rounded-lg border border-[var(--surface-border)] p-0.5",
        className,
      )}
    >
      {routing.locales.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={locale === option}
          onClick={() => changeLocale(option)}
          className={cn(
            "inline-flex h-7 w-8 cursor-pointer items-center justify-center rounded-md font-mono text-[10px] font-semibold uppercase tracking-wider transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]",
            locale === option
              ? "bg-[var(--accent)] text-[var(--accent-foreground)]"
              : "text-[var(--muted)] hover:text-[var(--foreground)]",
          )}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
