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
        "inline-flex items-center rounded-full border border-white/10 bg-white/5 p-1",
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
            "rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
            locale === option
              ? "bg-zinc-950 text-zinc-50"
              : "text-zinc-400 hover:text-zinc-50",
          )}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
