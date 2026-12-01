import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { ERPCaseStudy } from "@/components/sections/ERPCaseStudy";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { TechStack } from "@/components/sections/TechStack";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/ui/Navbar";
import { isAppLocale } from "@/i18n/routing";

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;

  if (!isAppLocale(locale)) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Projects />
        <ERPCaseStudy />
        <TechStack />
        <About />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
