"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import {
  ChevronLeft,
  ChevronRight,
  Images,
  Maximize2,
  X,
} from "lucide-react";
import { EASE } from "@/constants/animation";
import { cn } from "@/lib/utils";
import type { ProjectAccent } from "@/types";

const PAGE_SIZE = 4;

const accentGlow: Record<ProjectAccent, string> = {
  blue: "from-blue-500/35 via-blue-500/10",
  violet: "from-violet-500/35 via-violet-500/10",
  cyan: "from-cyan-500/35 via-cyan-500/10",
  emerald: "from-emerald-500/35 via-emerald-500/10",
  amber: "from-amber-500/35 via-amber-500/10",
  rose: "from-rose-500/35 via-rose-500/10",
  indigo: "from-indigo-500/35 via-indigo-500/10",
};

type ProjectGalleryProps = {
  images: string[];
  title: string;
  accent: ProjectAccent;
};

export function ProjectGallery({
  images,
  title,
  accent,
}: ProjectGalleryProps) {
  const t = useTranslations("ProjectDetail");
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const mobileRef = useRef<HTMLDivElement>(null);

  const pageStart = Math.floor(activeIndex / PAGE_SIZE) * PAGE_SIZE;
  const pageEnd = Math.min(pageStart + PAGE_SIZE, images.length);
  const pageCount = Math.ceil(images.length / PAGE_SIZE);
  const currentPage = Math.floor(activeIndex / PAGE_SIZE);
  const pageGroups = Array.from({ length: pageCount }, (_, page) =>
    images.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE),
  );
  const hasPages = images.length > PAGE_SIZE;

  const imageLabel = (index: number) =>
    t("screenLabel", { index: String(index + 1).padStart(2, "0") });

  const goTo = (index: number) => {
    if (images.length === 0) return;

    const nextIndex = (index + images.length) % images.length;
    setActiveIndex(nextIndex);

    const mobileTrack = mobileRef.current;
    if (mobileTrack && mobileTrack.offsetParent !== null) {
      mobileTrack.scrollTo({
        left: nextIndex * mobileTrack.clientWidth,
        behavior: "smooth",
      });
    }
  };

  const goToPage = (direction: number) => {
    const nextPageStart = pageStart + direction * PAGE_SIZE;
    if (nextPageStart < 0 || nextPageStart >= images.length) return;
    setActiveIndex(nextPageStart);
  };

  const setPage = (page: number) => {
    setActiveIndex(Math.min(page * PAGE_SIZE, images.length - 1));
  };

  const handleMobileScroll = () => {
    const mobileTrack = mobileRef.current;
    if (!mobileTrack || mobileTrack.clientWidth === 0) return;

    const nextIndex = Math.round(
      mobileTrack.scrollLeft / mobileTrack.clientWidth,
    );
    setActiveIndex(Math.min(nextIndex, images.length - 1));
  };

  const changeLightbox = (direction: number) => {
    setLightboxIndex((current) => {
      if (current === null) return null;
      return (current + direction + images.length) % images.length;
    });
  };

  useEffect(() => {
    if (lightboxIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightboxIndex(null);
      if (event.key === "ArrowLeft") {
        setLightboxIndex((current) =>
          current === null
            ? null
            : (current - 1 + images.length) % images.length,
        );
      }
      if (event.key === "ArrowRight") {
        setLightboxIndex((current) =>
          current === null ? null : (current + 1) % images.length,
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [images.length, lightboxIndex]);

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
          className={cn(
            "pointer-events-none absolute -right-28 -top-28 size-96 rounded-full bg-gradient-to-br to-transparent blur-3xl opacity-50",
            accentGlow[accent],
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

  const lightboxImage = lightboxIndex === null ? null : images[lightboxIndex];

  return (
    <>
      <div id="gallery" className="scroll-mt-24">
        <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--muted)]">
              {t("carouselLabel")}
            </span>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-[var(--foreground)] md:text-3xl">
              {t("galleryTitle")}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--muted)] md:text-right">
            {t("galleryHint")}
          </p>
        </div>

        <div className="relative hidden h-[420px] overflow-hidden md:block lg:h-[520px]">
          <motion.div
            className="flex h-full"
            initial={false}
            animate={{ x: `-${currentPage * 100}%` }}
            transition={{
              duration: reduceMotion ? 0 : 0.55,
              ease: EASE,
            }}
          >
            {pageGroups.map((pageImages, page) => (
              <div
                key={`gallery-page-${page}`}
                className="flex h-full w-full shrink-0 gap-2"
              >
                {pageImages.map((image, localIndex) => {
                  const index = page * PAGE_SIZE + localIndex;
                  const isActive = activeIndex === index;

                  return (
                    <motion.div
                      key={`${image}-${index}`}
                role="button"
                tabIndex={0}
                initial={false}
                animate={{ flexGrow: isActive ? 1 : 0 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.55,
                  ease: EASE,
                }}
                style={{
                  flexBasis: "6rem",
                  flexShrink: 0,
                  minWidth: "6rem",
                }}
                onClick={() =>
                  isActive ? setLightboxIndex(index) : setActiveIndex(index)
                }
                onKeyDown={(event) => {
                  if (event.key !== "Enter" && event.key !== " ") return;
                  event.preventDefault();
                  if (isActive) {
                    setLightboxIndex(index);
                  } else {
                    setActiveIndex(index);
                  }
                }}
                onMouseEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                aria-expanded={isActive}
                aria-label={
                  isActive
                    ? `${t("expand")}: ${imageLabel(index)}`
                    : imageLabel(index)
                }
                className={cn(
                  "group relative overflow-hidden rounded-2xl border bg-[var(--card-base)] text-left transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]",
                  isActive
                    ? "cursor-zoom-in border-[var(--accent)]"
                    : "cursor-pointer border-[var(--surface-border)] hover:border-[var(--accent)]",
                )}
              >
                {isActive ? (
                  <>
                    <Image
                      src={image}
                      alt={t("imageAlt", { title, index: index + 1 })}
                      fill
                      sizes="(min-width: 1024px) 900px, 70vw"
                      className="object-contain object-top p-1 rounded-2xl"
                    />
                    <span
                      aria-hidden
                      className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/85 via-black/35 to-transparent"
                    />
                  </>
                ) : (
                  <>
                    <span
                      aria-hidden
                      className="absolute inset-0 bg-[linear-gradient(145deg,var(--card-gradient-from),var(--card-gradient-to))]"
                    />
                    <span
                      aria-hidden
                      className={cn(
                        "absolute inset-0 bg-gradient-to-br to-transparent opacity-75",
                        accentGlow[accent],
                      )}
                    />
                    <span
                      aria-hidden
                      className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.08),transparent_55%)]"
                    />
                  </>
                )}
                <span
                  aria-hidden
                  className={cn(
                    "pointer-events-none absolute -bottom-24 -right-24 size-72 rounded-full bg-gradient-to-br to-transparent blur-3xl transition-opacity duration-500",
                    accentGlow[accent],
                    isActive ? "opacity-40" : "opacity-0",
                  )}
                />

                {isActive ? (
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                    <div className="min-w-0">
                      
                      <h3 className="mt-1 text-xl font-bold tracking-tight text-white">
                        {imageLabel(index)}
                      </h3>
                      <p className="mt-1 truncate text-xs text-white/65">
                        {title}
                      </p>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[var(--accent)] px-3 py-2 text-xs font-semibold text-[var(--accent-foreground)]">
                      <Maximize2 className="size-3.5" aria-hidden />
                      {t("expand")}
                    </span>
                  </div>
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-between py-4">
                    <span className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[var(--foreground)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="rotate-180 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--muted)] [writing-mode:vertical-rl]">
                      {imageLabel(index)}
                    </span>
                    <ChevronRight
                      className="size-3.5 text-[var(--muted)]"
                      aria-hidden
                    />
                  </div>
                )}
                    </motion.div>
                  );
                })}
              </div>
            ))}
          </motion.div>
        </div>

        <div
          ref={mobileRef}
          onScroll={handleMobileScroll}
          className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:hidden"
        >
          {images.map((image, index) => (
            <div
              key={`${image}-mobile-${index}`}
              role="button"
              tabIndex={0}
              onClick={() => setLightboxIndex(index)}
              onKeyDown={(event) => {
                if (event.key !== "Enter" && event.key !== " ") return;
                event.preventDefault();
                setLightboxIndex(index);
              }}
              aria-label={`${t("expand")}: ${imageLabel(index)}`}
              className="relative h-[360px] w-full flex-[0_0_100%] snap-center overflow-hidden rounded-2xl border border-[var(--surface-border)] bg-[var(--card-base)] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <Image
                src={image}
                alt={t("imageAlt", { title, index: index + 1 })}
                fill
                sizes="100vw"
                className="object-cover"
              />
              <span
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/60">
                    {imageLabel(index)}
                  </span>
                  <h3 className="mt-1 text-lg font-bold tracking-tight text-white">
                    {title}
                  </h3>
                </div>
                <span className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[var(--accent)] px-3 py-2 text-xs font-semibold text-[var(--accent-foreground)]">
                  <Maximize2 className="size-3.5" aria-hidden />
                  {t("expand")}
                </span>
              </div>
            </div>
          ))}
        </div>

        {images.length > 1 && (
          <>
            <div className="mt-5 hidden items-center justify-between gap-4 md:flex">
              <div className="flex items-center gap-2">
                {hasPages && (
                  <>
                    <button
                      type="button"
                      onClick={() => goToPage(-1)}
                      disabled={pageStart === 0}
                      aria-label={t("previousSlide")}
                      className="inline-flex size-10 items-center justify-center rounded-full border border-[var(--surface-border)] bg-[var(--inner-bg)] text-[var(--foreground)] transition-colors duration-200 hover:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-[var(--surface-border)]"
                    >
                      <ChevronLeft className="size-4" aria-hidden />
                    </button>
                    <button
                      type="button"
                      onClick={() => goToPage(1)}
                      disabled={pageEnd >= images.length}
                      aria-label={t("nextSlide")}
                      className="inline-flex size-10 items-center justify-center rounded-full border border-[var(--surface-border)] bg-[var(--inner-bg)] text-[var(--foreground)] transition-colors duration-200 hover:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-[var(--surface-border)]"
                    >
                      <ChevronRight className="size-4" aria-hidden />
                    </button>
                  </>
                )}
              </div>

              <div className="flex flex-1 flex-wrap justify-center gap-2">
                {Array.from({ length: pageCount }, (_, page) => (
                  <button
                    key={`page-dot-${page}`}
                    type="button"
                    onClick={() => setPage(page)}
                    aria-label={t("goToPage", { page: page + 1 })}
                    aria-current={currentPage === page}
                    className={cn(
                      "h-2 rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]",
                      currentPage === page
                        ? "w-8 bg-[var(--accent)]"
                        : "w-2 bg-[var(--muted)] opacity-40 hover:opacity-70",
                    )}
                  />
                ))}
              </div>

              <span className="font-mono text-[11px] tracking-[0.18em] text-[var(--muted)]">
                {String(pageStart + 1).padStart(2, "0")}–
                {String(pageEnd).padStart(2, "0")} /{" "}
                {String(images.length).padStart(2, "0")}
              </span>
            </div>

            <div className="mt-5 flex items-center justify-between gap-4 md:hidden">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => goTo(activeIndex - 1)}
                  aria-label={t("previousSlide")}
                  className="inline-flex size-10 items-center justify-center rounded-full border border-[var(--surface-border)] bg-[var(--inner-bg)] text-[var(--foreground)] transition-colors duration-200 hover:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                >
                  <ChevronLeft className="size-4" aria-hidden />
                </button>
                <button
                  type="button"
                  onClick={() => goTo(activeIndex + 1)}
                  aria-label={t("nextSlide")}
                  className="inline-flex size-10 items-center justify-center rounded-full border border-[var(--surface-border)] bg-[var(--inner-bg)] text-[var(--foreground)] transition-colors duration-200 hover:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                >
                  <ChevronRight className="size-4" aria-hidden />
                </button>
              </div>

              <div className="flex flex-1 flex-wrap justify-center gap-2">
                {images.map((image, index) => (
                  <button
                    key={`dot-${image}-${index}`}
                    type="button"
                    onClick={() => goTo(index)}
                    aria-label={t("goToSlide", { index: index + 1 })}
                    aria-current={activeIndex === index}
                    className={cn(
                      "h-2 rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]",
                      activeIndex === index
                        ? "w-8 bg-[var(--accent)]"
                        : "w-2 bg-[var(--muted)] opacity-40 hover:opacity-70",
                    )}
                  />
                ))}
              </div>

              <span className="font-mono text-[11px] tracking-[0.18em] text-[var(--muted)]">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(images.length).padStart(2, "0")}
              </span>
            </div>
          </>
        )}
      </div>

      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            key="project-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={t("lightboxLabel")}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
            onClick={() => setLightboxIndex(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.25, ease: EASE }}
              className="relative h-[min(78vh,900px)] w-full max-w-6xl"
              onClick={(event) => event.stopPropagation()}
            >
              <Image
                src={lightboxImage}
                alt={t("imageAlt", {
                  title,
                  index: (lightboxIndex ?? 0) + 1,
                })}
                fill
                priority
                sizes="100vw"
                className="object-contain"
              />
            </motion.div>

            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                setLightboxIndex(null);
              }}
              aria-label={t("close")}
              className="absolute right-4 top-4 inline-flex size-11 items-center justify-center rounded-full border border-white/15 bg-black/40 text-white backdrop-blur-md transition-colors hover:border-white/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white md:right-8 md:top-8"
            >
              <X className="size-5" aria-hidden />
            </button>

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    changeLightbox(-1);
                  }}
                  aria-label={t("previousSlide")}
                  className="absolute left-4 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/40 text-white backdrop-blur-md transition-colors hover:border-white/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white md:left-8"
                >
                  <ChevronLeft className="size-5" aria-hidden />
                </button>
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    changeLightbox(1);
                  }}
                  aria-label={t("nextSlide")}
                  className="absolute right-4 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/40 text-white backdrop-blur-md transition-colors hover:border-white/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white md:right-8"
                >
                  <ChevronRight className="size-5" aria-hidden />
                </button>
              </>
            )}

            <span className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full border border-white/15 bg-black/40 px-3 py-1.5 font-mono text-[11px] tracking-[0.16em] text-white/80 backdrop-blur-md">
              {t("lightboxCounter", {
                current: (lightboxIndex ?? 0) + 1,
                total: images.length,
              })}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
