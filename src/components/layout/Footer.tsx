import { ArrowUp } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { contact } from "@/data/contact";
import { Link } from "@/i18n/navigation";
import { CurrentYear } from "@/components/ui/CurrentYear";

export async function Footer() {
  const t = await getTranslations("Footer");

  return (
    <footer className="border-t border-white/5 bg-surface/30 px-6 py-10 md:px-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-semibold text-zinc-50">{contact.name}</p>
          <p className="mt-1 text-xs text-zinc-500">{t("role")}</p>
        </div>

        <p className="text-xs text-zinc-600">
          © <CurrentYear /> {contact.name}. {t("rights")}
        </p>

        <Link
          href="#home"
          className="inline-flex w-fit items-center gap-2 text-xs font-medium text-zinc-400 transition-colors duration-300 hover:text-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          {t("backToTop")}
          <ArrowUp className="size-4" aria-hidden />
        </Link>
      </div>
    </footer>
  );
}
