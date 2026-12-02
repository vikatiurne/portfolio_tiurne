"use client";

import { useTranslations } from "next-intl";
import { ArrowUpRight, ExternalLink, Image as ImageIcon } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { projectLinks } from "@/data/project-links";
import { projectMedia } from "@/data/project-media";
import type { Project } from "@/types";
import { cn } from "@/lib/utils";

type ProjectActionsProps = {
  project: Project;
  onMediaOpen?: (trigger: HTMLButtonElement) => void;
  variant?: "card" | "modal";
};

export function ProjectActions({
  project,
  onMediaOpen,
  variant = "card",
}: ProjectActionsProps) {
  const t = useTranslations("Projects.items");
  const tMedia = useTranslations("Media");
  const tModal = useTranslations("Modal");
  const media = projectMedia[project.id];
  const links = projectLinks[project.id] ?? [];

  if (!media && links.length === 0) return null;

  const isCard = variant === "card";
  const actionClasses = cn(
    "inline-flex items-center gap-1.5 rounded-full border border-[var(--surface-border)] bg-[var(--inner-bg)] text-[var(--muted)] transition-colors duration-200 hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]",
    isCard ? "px-2.5 py-1 text-[10px]" : "px-3 py-1.5 text-xs",
  );

  return (
    <div className={cn("flex flex-wrap items-center gap-2", isCard && "justify-end")}>
      {media && onMediaOpen && (
        <button
          type="button"
          onClick={(event) => onMediaOpen(event.currentTarget)}
          aria-label={`${tMedia("open")} — ${t(`${project.id}.title`)}`}
          className={actionClasses}
        >
          <ImageIcon className="size-3.5" aria-hidden />
          <span>{tMedia("count", { count: media.slides.length })}</span>
        </button>
      )}

      {links.map((link) => (
        <a
          key={`${link.kind}-${link.href}`}
          href={link.href}
          target="_blank"
          rel="noreferrer noopener"
          aria-label={`${tModal(link.kind)} — ${t(`${project.id}.title`)}`}
          className={actionClasses}
        >
          {link.kind === "live" ? (
            <ExternalLink className="size-3.5" aria-hidden />
          ) : (
            <SiGithub className="size-3.5" aria-hidden />
          )}
          <span>{tModal(link.kind)}</span>
          <ArrowUpRight className="size-3 text-[var(--muted)]" aria-hidden />
        </a>
      ))}
    </div>
  );
}
