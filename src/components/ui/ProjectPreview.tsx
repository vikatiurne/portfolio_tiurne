import Image from "next/image";
import { Code2 } from "lucide-react";
import { projectMedia } from "@/data/project-media";
import type {
  Project,
  ProjectAccent,
  ProjectMediaImageSlide,
  ProjectMediaVideoSlide,
} from "@/types";
import { cn } from "@/lib/utils";

const accentClasses: Record<ProjectAccent, string> = {
  blue: "from-blue-500/30 via-blue-500/10",
  violet: "from-violet-500/30 via-violet-500/10",
  cyan: "from-cyan-500/30 via-cyan-500/10",
  emerald: "from-emerald-500/30 via-emerald-500/10",
  amber: "from-amber-500/30 via-amber-500/10",
  rose: "from-rose-500/30 via-rose-500/10",
  indigo: "from-indigo-500/30 via-indigo-500/10",
};

type ProjectPreviewProps = {
  project: Project;
};

export function ProjectPreview({ project }: ProjectPreviewProps) {
  const media = projectMedia[project.id];
  const videoSlide = media?.slides.find(
    (slide): slide is ProjectMediaVideoSlide => slide.type === "video",
  );
  const imageSlide = media?.slides.find(
    (slide): slide is ProjectMediaImageSlide => slide.type === "image",
  );

  return (
    <div className="relative aspect-video overflow-hidden bg-zinc-950">
      {videoSlide ? (
        <video
          poster={videoSlide.poster}
          className="absolute inset-0 size-full object-cover"
          muted
          loop
          autoPlay
          playsInline
          preload="metadata"
          aria-hidden
          tabIndex={-1}
          disablePictureInPicture
        >
          {videoSlide.webm && (
            <source src={videoSlide.webm} type="video/webm" />
          )}
          {videoSlide.mp4 && <source src={videoSlide.mp4} type="video/mp4" />}
        </video>
      ) : imageSlide ? (
        <Image
          src={imageSlide.src}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
        />
      ) : (
        <div
          className={cn(
            "absolute inset-0 flex items-center justify-center bg-gradient-to-br to-transparent",
            accentClasses[project.accent],
          )}
        >
          <span
            aria-hidden
            className="absolute text-[9rem] font-semibold leading-none text-white/[0.04]"
          >
            {project.number}
          </span>
          <Code2 className="relative size-12 text-white/20" aria-hidden />
        </div>
      )}

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent"
      />

      <span className="absolute left-4 top-4 rounded-full border border-white/10 bg-zinc-950/60 px-3 py-1 text-[11px] font-semibold tracking-[0.2em] text-zinc-300 backdrop-blur-md">
        {project.number}
      </span>
    </div>
  );
}
