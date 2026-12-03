import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { projects } from "@/data/projects";
import { isAppLocale } from "@/i18n/routing";
import { ProjectDetail } from "@/components/sections/ProjectDetail";

type PageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isAppLocale(locale)) return {};

  const project = projects.find((entry) => entry.id === slug);
  if (!project) return {};

  const t = await getTranslations({ locale, namespace: "Projects.items" });
  const tMetadata = await getTranslations({ locale, namespace: "Metadata" });

  return {
    title: `${t(`${project.id}.title`)} — ${tMetadata("siteName")}`,
    description: t(`${project.id}.description`),
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { locale, slug } = await params;
  if (!isAppLocale(locale)) notFound();

  setRequestLocale(locale);

  const project = projects.find((entry) => entry.id === slug);
  if (!project) notFound();

  return <ProjectDetail project={project} />;
}
