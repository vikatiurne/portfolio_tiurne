"use client";

import { AnimatePresence } from "framer-motion";
import { ERPCaseStudyModal } from "@/components/sections/ERPCaseStudy";
import { ProjectMediaModal } from "@/components/ui/ProjectMediaModal";
import { ProjectModal } from "@/components/ui/ProjectModal";
import { useProjectModals } from "@/components/providers/ProjectModalProvider";

export function ProjectModals() {
  const {
    selectedProject,
    mediaProject,
    erpOpen,
    closeProject,
    closeMedia,
    closeErp,
  } = useProjectModals();

  return (
    <AnimatePresence>
      {erpOpen && <ERPCaseStudyModal onClose={closeErp} />}
      {selectedProject && (
        <ProjectModal
          key={selectedProject.id}
          project={selectedProject}
          onClose={closeProject}
        />
      )}
      {mediaProject && (
        <ProjectMediaModal
          key={`media-${mediaProject.id}`}
          project={mediaProject}
          onClose={closeMedia}
        />
      )}
    </AnimatePresence>
  );
}
