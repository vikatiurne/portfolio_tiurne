"use client";

import { useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ProjectMedia as ProjectMediaData } from "@/types";
import { cn } from "@/lib/utils";

type ProjectMediaProps = {
  media: ProjectMediaData;
  reduceMotion: boolean | null;
};

export function ProjectMedia({ media, reduceMotion }: ProjectMediaProps) {
  const t = useTranslations("Media");
  const [index, setIndex] = useState(0);
  const total = media.slides.length;
  const slide = media.slides[index];

  const changeSlide = (step: number) => {
    setIndex((current) => (current + step + total) % total);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      changeSlide(-1);
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      changeSlide(1);
    }
  };

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label={t("label")}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="relative aspect-video w-full overflow-hidden rounded-2xl border border-[var(--surface-border)] bg-[var(--card-bg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
    >
      {slide.type === "video" && !reduceMotion ? (
        <video
          key={slide.poster}
          poster={slide.poster}
          className="absolute inset-0 size-full object-contain"
          muted
          loop
          autoPlay
          playsInline
          preload="metadata"
          aria-hidden
          tabIndex={-1}
          disablePictureInPicture
        >
          {slide.webm && <source src={slide.webm} type="video/webm" />}
          {slide.mp4 && <source src={slide.mp4} type="video/mp4" />}
        </video>
      ) : (
        <Image
          key={slide.type === "video" ? slide.poster : slide.src}
          src={slide.type === "video" ? slide.poster : slide.src}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, 48rem"
          className="object-contain"
        />
      )}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950/40 via-transparent to-transparent" />

      <button
        type="button"
        aria-label={t("previous")}
        onClick={() => changeSlide(-1)}
        className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full border border-[var(--surface-border)] bg-[var(--card-bg)] p-1.5 text-[var(--foreground)] backdrop-blur-md transition-colors duration-300 hover:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
      >
        <ChevronLeft className="size-4" aria-hidden />
      </button>

      <button
        type="button"
        aria-label={t("next")}
        onClick={() => changeSlide(1)}
        className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full border border-[var(--surface-border)] bg-[var(--card-bg)] p-1.5 text-[var(--foreground)] backdrop-blur-md transition-colors duration-300 hover:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
      >
        <ChevronRight className="size-4" aria-hidden />
      </button>

      <span
        aria-live="polite"
        className="absolute bottom-3 left-3 rounded-full border border-[var(--surface-border)] bg-[var(--card-bg)] px-2.5 py-1 text-[10px] font-medium text-[var(--foreground)] backdrop-blur-md"
      >
        {t("slide", { current: index + 1, total })}
      </span>

      <div className="absolute bottom-3 right-3 z-10 flex items-center gap-1.5">
        {media.slides.map((_, dotIndex) => (
          <button
            key={dotIndex}
            type="button"
            aria-label={t("slide", { current: dotIndex + 1, total })}
            aria-current={dotIndex === index}
            onClick={() => setIndex(dotIndex)}
            className={cn(
              "size-1.5 rounded-full transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]",
              dotIndex === index ? "bg-[var(--accent)]" : "bg-[var(--muted)] opacity-40 hover:opacity-70",
            )}
          />
        ))}
      </div>
    </div>
  );
}
