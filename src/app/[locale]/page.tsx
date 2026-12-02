import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { TechStack } from "@/components/sections/TechStack";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/ui/Navbar";
import { ProjectModals } from "@/components/ui/ProjectModals";
import { StickyMarquee } from "@/components/ui/StickyMarquee";
import { ProjectModalProvider } from "@/components/providers/ProjectModalProvider";
import { isAppLocale } from "@/i18n/routing";

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;

  if (!isAppLocale(locale)) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <ProjectModalProvider>
      <StickyMarquee />
      <Navbar />

      <main>
        <Hero />
        <Projects />
        <About />
        <TechStack />
        <Contact />
      </main>

      <ProjectModals />
      <Footer />
    </ProjectModalProvider>
  );
}
