"use client";

import { Moon, Sun } from "lucide-react";
import { useTranslations } from "next-intl";
import { useTheme, type Theme } from "@/components/providers/ThemeProvider";
import { cn } from "@/lib/utils";

const themes: { id: Theme; icon: typeof Sun }[] = [
  { id: "violet", icon: Moon },
  { id: "blueprint", icon: Sun },
];

export function ThemeSwitcher({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme();
  const t = useTranslations("ThemeSwitcher");

  return (
    <div
      role="group"
      aria-label={t("group")}
      className={cn("flex items-center gap-0.5", className)}
    >
      {themes.map((item) => {
        const active = theme === item.id;
        const Icon = item.icon;
        const label = item.id === "violet" ? t("dark") : t("light");
        return (
          <button
            key={item.id}
            type="button"
            aria-pressed={active}
            aria-label={label}
            title={label}
            onClick={() => setTheme(item.id)}
            className={cn(
              "inline-flex size-7 cursor-pointer items-center justify-center rounded-md transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]",
              active
                ? "bg-[var(--accent)] text-[var(--accent-foreground)]"
                : "text-[var(--muted)] hover:text-[var(--foreground)]",
            )}
          >
            <Icon className="size-3.5" aria-hidden />
          </button>
        );
      })}
    </div>
  );
}
