import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { About } from "@/components/sections/About";
import { ERPCaseStudy } from "@/components/sections/ERPCaseStudy";
import { Hero } from "@/components/sections/Hero";
import { TechStack } from "@/components/sections/TechStack";
import { Projects } from "@/components/sections/Projects";
import { Navbar } from "@/components/ui/Navbar";
import { isAppLocale } from "@/i18n/routing";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({
    locale: isAppLocale(locale) ? locale : "uk",
    namespace: "Metadata",
  });

  return {
    title: {
      default: t("title"),
      template: "%s | Portfolio",
    },
    description: t("description"),
  };
}

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;

  if (!isAppLocale(locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "Sections" });

  const sections = [
    {
      id: "contact",
      title: t("contactTitle"),
      description: t("contactDescription"),
    },
  ];

  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Projects />
        <ERPCaseStudy />
        <TechStack />
        <About />

        {sections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className="scroll-mt-24 border-t border-white/5 bg-surface/30 px-6 py-32 md:px-10"
          >
            <div className="mx-auto max-w-6xl">
              <h2 className="text-3xl font-semibold tracking-tight text-zinc-50 md:text-5xl">
                {section.title}
              </h2>
              <p className="mt-4 max-w-xl text-zinc-400">{section.description}</p>
            </div>
          </section>
        ))}
      </main>
    </>
  );
}
