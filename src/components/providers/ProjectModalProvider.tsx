"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Project } from "@/types";

type ProjectModalContextValue = {
  selectedProject: Project | null;
  mediaProject: Project | null;
  erpOpen: boolean;
  openProject: (project: Project) => void;
  openMedia: (project: Project) => void;
  openErp: () => void;
  closeProject: () => void;
  closeMedia: () => void;
  closeErp: () => void;
};

const ProjectModalContext = createContext<ProjectModalContextValue | null>(null);

export function useProjectModals() {
  const context = useContext(ProjectModalContext);
  if (!context) {
    throw new Error("useProjectModals must be used within ProjectModalProvider");
  }
  return context;
}

export function ProjectModalProvider({ children }: { children: ReactNode }) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [mediaProject, setMediaProject] = useState<Project | null>(null);
  const [erpOpen, setErpOpen] = useState(false);

  const openProject = useCallback((project: Project) => setSelectedProject(project), []);
  const openMedia = useCallback((project: Project) => setMediaProject(project), []);
  const openErp = useCallback(() => setErpOpen(true), []);
  const closeProject = useCallback(() => setSelectedProject(null), []);
  const closeMedia = useCallback(() => setMediaProject(null), []);
  const closeErp = useCallback(() => setErpOpen(false), []);

  const value = useMemo(
    () => ({
      selectedProject,
      mediaProject,
      erpOpen,
      openProject,
      openMedia,
      openErp,
      closeProject,
      closeMedia,
      closeErp,
    }),
    [
      selectedProject,
      mediaProject,
      erpOpen,
      openProject,
      openMedia,
      openErp,
      closeProject,
      closeMedia,
      closeErp,
    ],
  );

  return (
    <ProjectModalContext.Provider value={value}>
      {children}
    </ProjectModalContext.Provider>
  );
}
