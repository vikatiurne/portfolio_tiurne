"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { useTranslations } from "next-intl";
import { ChevronLeft, ChevronRight, Images } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ProjectAccent } from "@/types";

const accentClasses: Record<ProjectAccent, string> = {
  blue: "from-blue-500/30 via-blue-500/10",
  violet: "from-violet-500/30 via-violet-500/10",
  cyan: "from-cyan-500/30 via-cyan-500/10",
  emerald: "from-emerald-500/30 via-emerald-500/10",
  amber: "from-amber-500/30 via-amber-500/10",
  rose: "from-rose-500/30 via-rose-500/10",
  indigo: "from-indigo-500/30 via-indigo-500/10",
};

type ProjectCarouselProps = {
  images: string[];
  title: string;
  accent: ProjectAccent;
};

export function ProjectCarousel({
  images,
  title,
  accent,
}: ProjectCarouselProps) {
  const t = useTranslations("ProjectDetail");
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: images.length > 1,
  });
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };

    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);

    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi]);

  if (images.length === 0) {
    return (
      <div
        id="gallery"
        role="img"
        aria-label={t("noImages")}
        className="relative flex aspect-[16/10] w-full scroll-mt-24 items-center justify-center overflow-hidden rounded-2xl border border-[var(--surface-border)] bg-[var(--card-bg)]"
      >
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[length:48px_48px] opacity-50"
        />
        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute -right-28 -top-28 size-96 rounded-full bg-gradient-to-br to-transparent blur-3xl opacity-50",
            accentClasses[accent],
          )}
        />
        <div className="relative flex flex-col items-center px-6 text-center">
          <span className="flex size-16 items-center justify-center rounded-2xl border border-[var(--surface-border)] bg-[var(--inner-bg)] text-[var(--muted)]">
            <Images className="size-7" aria-hidden />
          </span>
          <p className="mt-5 text-sm font-medium text-[var(--foreground)]">
            {t("noImages")}
          </p>
          <p className="mt-2 max-w-sm text-xs leading-relaxed text-[var(--muted)]">
            {t("noImagesHint")}
          </p>
        </div>
      </div>
    );
  }

  const hasMultipleSlides = images.length > 1;

  return (
    <div
      id="gallery"
      role="region"
      aria-roledescription="carousel"
      aria-label={t("carouselLabel")}
      className="relative scroll-mt-24 overflow-hidden rounded-2xl border border-[var(--surface-border)] bg-[var(--card-bg)]"
    >
      <div ref={emblaRef} className="overflow-hidden">
        <div className="flex touch-pan-y">
          {images.map((image, index) => (
            <div
              key={`${image}-${index}`}
              className="relative aspect-[16/10] min-w-0 flex-[0_0_100%]"
            >
              <Image
                src={image}
                alt={t("imageAlt", { title, index: index + 1 })}
                fill
                sizes="(min-width: 1024px) 1152px, 100vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      {hasMultipleSlides && (
        <>
          <div className="pointer-events-none absolute inset-x-4 top-1/2 flex -translate-y-1/2 justify-between">
            <button
              type="button"
              onClick={() => emblaApi?.scrollPrev()}
              aria-label={t("previousSlide")}
              className="pointer-events-auto inline-flex size-10 items-center justify-center rounded-full border border-[var(--surface-border)] bg-[var(--card-bg)] text-[var(--foreground)] backdrop-blur-md transition-colors duration-200 hover:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <ChevronLeft className="size-5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => emblaApi?.scrollNext()}
              aria-label={t("nextSlide")}
              className="pointer-events-auto inline-flex size-10 items-center justify-center rounded-full border border-[var(--surface-border)] bg-[var(--card-bg)] text-[var(--foreground)] backdrop-blur-md transition-colors duration-200 hover:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <ChevronRight className="size-5" aria-hidden />
            </button>
          </div>

          <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2">
            {images.map((image, index) => (
              <button
                key={`dot-${image}-${index}`}
                type="button"
                onClick={() => emblaApi?.scrollTo(index)}
                aria-label={t("goToSlide", { index: index + 1 })}
                aria-current={selectedIndex === index}
                className={cn(
                  "h-2 rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]",
                  selectedIndex === index
                    ? "w-8 bg-[var(--accent)]"
                    : "w-2 bg-[var(--muted)] opacity-40 hover:opacity-70",
                )}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
