"use client";

import { motion, type Variants } from "framer-motion";
import { useTranslations } from "next-intl";
import { EASE } from "@/constants/animation";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/ui/ProjectCard";

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const gridVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE },
  },
};

export function Projects() {
  const t = useTranslations("Projects");

  return (
    <section
      id="projects"
      className="scroll-mt-24 border-t border-white/5 bg-background px-6 py-32 md:px-10"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="mx-auto max-w-6xl"
      >
        <motion.div variants={itemVariants} className="max-w-2xl">
          <span className="text-[11px] font-medium uppercase tracking-[0.25em] text-blue-400">
            {t("eyebrow")}
          </span>
          <h2 className="mt-4 text-4xl font-semibold leading-tight tracking-tight text-zinc-50 md:text-6xl">
            {t("title")}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-zinc-400 md:text-lg">
            {t("description")}
          </p>
        </motion.div>

        <motion.div
          variants={gridVariants}
          className="mt-14 grid auto-rows-[minmax(260px,auto)] grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
        >
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
