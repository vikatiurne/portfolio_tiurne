"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { EASE } from "@/constants/animation";
import { navigationLinks } from "@/data/navigation";
import { Link } from "@/i18n/navigation";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { cn } from "@/lib/utils";

const sectionIds = ["projects", "about", "tech-stack", "contact"];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("projects");
  const t = useTranslations("Navbar");

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: [0.1, 0.3, 0.6] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-11 z-40 px-4 pb-2 pt-2 md:px-8">
      <motion.nav
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE }}
        className="mx-auto flex h-16 max-w-6xl flex-nowrap items-center justify-between gap-3 rounded-2xl border border-[var(--surface-border)] bg-[var(--header-bg)] px-4 shadow-sm backdrop-blur-md sm:px-5"
      >
        <Link
          href="#home"
          className="flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          onClick={() => setIsOpen(false)}
        >
          <span className="hidden sm:block">
            <span className="block text-sm font-bold leading-tight text-[var(--foreground)]">
              Вікторія Тюрне
            </span>
            <span className="block font-mono text-[10px] leading-tight text-[var(--muted)]">
              Frontend / Fullstack Engineer
            </span>
          </span>
        </Link>

        <div className="hidden flex-nowrap items-center gap-5 md:flex">
          {navigationLinks.map((link) => {
            const id = link.href.replace("#", "");
            const isActive = active === id;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "whitespace-nowrap text-[12px] font-medium transition-opacity duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]",
                  isActive
                    ? "text-[var(--foreground)] opacity-100"
                    : "text-[var(--muted)] opacity-70 hover:opacity-100",
                )}
              >
                {t(link.labelKey)}
              </Link>
            );
          })}
        </div>

        <div className="hidden flex-nowrap items-center gap-3 md:flex">
          <LanguageSwitcher />
          <Link
            href="#contact"
            className="inline-flex h-9 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[var(--accent)] px-4 text-sm font-medium text-[var(--accent-foreground)] transition-opacity duration-200 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            {t("letsTalk")}
            <ArrowUpRight className="size-4" />
          </Link>
        </div>

        <button
          type="button"
          aria-label={isOpen ? t("closeNavigation") : t("openNavigation")}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsOpen((current) => !current)}
          className="inline-flex size-10 items-center justify-center rounded-xl border border-[var(--surface-border)] bg-[var(--surface)] text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] md:hidden"
        >
          {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </motion.nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="mx-auto mt-2 max-w-6xl rounded-2xl border border-[var(--surface-border)] bg-[var(--surface)] p-3 backdrop-blur-xl md:hidden"
          >
            {navigationLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block rounded-xl px-4 py-3 text-sm text-[var(--muted)] transition-colors duration-200 hover:bg-[var(--inner-bg)] hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                {t(link.labelKey)}
              </Link>
            ))}
            <LanguageSwitcher className="mt-3 flex w-fit" />
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
