import { ArrowUp } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { contact } from "@/data/contact";
import { Link } from "@/i18n/navigation";
import { CurrentYear } from "@/components/ui/CurrentYear";

export async function Footer() {
  const t = await getTranslations("Footer");

  return (
    <footer className="border-t border-[var(--surface-border)] px-4 py-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-[var(--foreground)]">{contact.name}</p>
          <p className="mt-1 font-mono text-[11px] text-[var(--muted)]">{t("role")}</p>
        </div>

        <p className="font-mono text-[11px] text-[var(--muted)]">
          © <CurrentYear /> {contact.name}. {t("rights")}
        </p>

        <Link
          href="#home"
          className="inline-flex w-fit items-center gap-2 font-mono text-[11px] text-[var(--muted)] transition-colors hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        >
          {t("backToTop")}
          <ArrowUp className="size-3.5" aria-hidden />
        </Link>
      </div>
    </footer>
  );
}
