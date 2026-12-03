'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useLocale, useTranslations } from 'next-intl';
import {
  AlertTriangle,
  Boxes,
  Check,
  Code2,
  Lightbulb,
  TrendingUp,
  X,
  type LucideIcon,
} from 'lucide-react';
import { EASE } from '@/constants/animation';
import { useProjectModals } from '@/components/providers/ProjectModalProvider';
import { useSmoothScroll } from '@/components/providers/SmoothScroll';
import { ProjectActions } from '@/components/ui/ProjectActions';
import { cn } from '@/lib/utils';
import type { Project } from '@/types';

function CaseStudySectionBlock({
  title,
  items,
  icon: Icon,
}: {
  title: string;
  items: string[];
  icon: LucideIcon;
}) {
  return (
    <section className="rounded-3xl border border-[var(--surface-border)] bg-[var(--inner-bg)] p-5 sm:p-6">
      <div className="flex items-center gap-3">
        <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-xl border border-[var(--surface-border)] bg-[var(--card-base)] text-[var(--accent)]">
          <Icon className="size-4" aria-hidden />
        </span>
        <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--muted)]">
          {title}
        </h3>
      </div>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-sm leading-relaxed text-[var(--foreground)]">
            <Check className="mt-0.5 size-4 shrink-0 text-[var(--accent)]" aria-hidden />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function CaseStudyFeatures({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="rounded-3xl border border-[var(--surface-border)] bg-[var(--inner-bg)] p-5 sm:p-6">
      <div className="flex items-center gap-3">
        <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-xl border border-[var(--surface-border)] bg-[var(--card-base)] text-[var(--accent)]">
          <Boxes className="size-4" aria-hidden />
        </span>
        <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--muted)]">
          {title}
        </h3>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {items.map((item) => {
          const separatorIndex = item.indexOf(':');
          const name = separatorIndex > 0 ? item.slice(0, separatorIndex) : item;
          const description =
            separatorIndex > 0 ? item.slice(separatorIndex + 1).trim() : '';

          return (
            <article
              key={item}
              className="rounded-2xl border border-[var(--surface-border)] bg-[var(--card-base)] p-4"
            >
              <h4 className="text-sm font-semibold text-[var(--foreground)]">{name}</h4>
              {description && (
                <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">
                  {description}
                </p>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const t = useTranslations('Projects.items');
  const tModal = useTranslations('Modal');
  const locale = useLocale();
  const { openMedia } = useProjectModals();
  const { lockScroll, unlockScroll } = useSmoothScroll();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const details = locale === 'en' ? project.details.en : project.details.uk;
  const caseStudy = project.caseStudy
    ? project.caseStudy[locale === 'en' ? 'en' : 'uk']
    : null;

  useEffect(() => {
    lockScroll();
    return () => unlockScroll();
  }, [lockScroll, unlockScroll]);

  useEffect(() => {
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25, ease: EASE }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
    >
      <button
        type="button"
        tabIndex={-1}
        aria-label={tModal('close')}
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-black/70 backdrop-blur-sm"
      />

      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby={`project-title-${project.id}`}
        tabIndex={-1}
        data-lenis-prevent
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.98 }}
        transition={{ duration: 0.3, ease: EASE }}
        className={cn(
          'relative z-10 max-h-[88vh] w-full overflow-y-auto rounded-3xl border border-[var(--surface-border)] bg-[var(--card-bg)] p-6 shadow-2xl shadow-black/40 md:p-8',
          caseStudy ? 'max-w-4xl' : 'max-w-3xl',
        )}
      >
        <div className="flex items-start justify-between gap-6">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[var(--muted)]">
                {project.number}
              </span>
              <span className="rounded-full border border-[var(--surface-border)] bg-[var(--inner-bg)] px-3 py-1 text-[11px] font-medium text-[var(--muted)]">
                {t(`${project.id}.category`)}
              </span>
            </div>

            <h2
              id={`project-title-${project.id}`}
              className="mt-4 text-xl font-bold tracking-tight text-[var(--foreground)] md:text-2xl"
            >
              {t(`${project.id}.title`)}
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={tModal('close')}
            className="shrink-0 rounded-full border border-[var(--surface-border)] bg-[var(--inner-bg)] p-2 text-[var(--muted)] transition-colors hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <X className="size-5" aria-hidden />
          </button>
        </div>

        <div className="mt-6 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--muted)]">
              {tModal(caseStudy ? 'caseStudy' : 'projectDetails')}
            </h3>
            <ProjectActions
              project={project}
              variant="modal"
              onMediaOpen={() => openMedia(project)}
            />
          </div>

          {caseStudy ? (
            <>
              {caseStudy.longDescription && (
                <p className="border-l-2 border-[var(--accent)] pl-4 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
                  {caseStudy.longDescription}
                </p>
              )}

              <div className="grid gap-3 sm:grid-cols-3">
                {caseStudy.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-[var(--surface-border)] bg-[linear-gradient(135deg,var(--card-gradient-from),var(--card-gradient-to))] p-4"
                  >
                    <p className="text-2xl font-bold tracking-tight text-[var(--foreground)]">
                      {stat.value}
                    </p>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--muted)]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              <CaseStudySectionBlock
                icon={AlertTriangle}
                title={caseStudy.challenge.title}
                items={caseStudy.challenge.items}
              />
              <CaseStudySectionBlock
                icon={Lightbulb}
                title={caseStudy.solution.title}
                items={caseStudy.solution.items}
              />
              <CaseStudyFeatures
                title={caseStudy.features.title}
                items={caseStudy.features.items}
              />
              <CaseStudySectionBlock
                icon={TrendingUp}
                title={caseStudy.results.title}
                items={caseStudy.results.items}
              />

              <div className="grid gap-6 md:grid-cols-2">
                <section>
                  <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--muted)]">
                    {tModal('role')}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--foreground)]">
                    {t(`${project.id}.role`)}
                  </p>
                </section>

                <section>
                  <div className="flex items-center gap-2">
                    <Code2 className="size-3.5 text-[var(--accent)]" aria-hidden />
                    <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--muted)]">
                      {tModal('stack')}
                    </h3>
                  </div>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {caseStudy.stack.map((technology) => (
                      <li
                        key={technology}
                        className="rounded-md border border-[var(--surface-border)] bg-[var(--inner-bg)] px-2.5 py-1 font-mono text-[11px] text-[var(--muted)]"
                      >
                        {technology}
                      </li>
                    ))}
                  </ul>
                </section>
              </div>
            </>
          ) : (
            <>
              <section>
                <ul className="grid gap-3">
                  {details.map((detail) => (
                    <li
                      key={detail}
                      className="flex gap-3 rounded-2xl border border-[var(--surface-border)] bg-[var(--inner-bg)] p-4 text-sm leading-relaxed text-[var(--foreground)]"
                    >
                      <Check className="mt-0.5 size-4 shrink-0 text-[var(--accent)]" aria-hidden />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <div className="grid gap-6 md:grid-cols-2">
                <section>
                  <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--muted)]">
                    {tModal('role')}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--foreground)]">
                    {t(`${project.id}.role`)}
                  </p>
                </section>

                <section>
                  <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--muted)]">
                    {tModal('stack')}
                  </h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {project.stack.map((technology) => (
                      <li
                        key={technology}
                        className="rounded-md border border-[var(--surface-border)] bg-[var(--inner-bg)] px-2.5 py-1 font-mono text-[11px] text-[var(--muted)]"
                      >
                        {technology}
                      </li>
                    ))}
                  </ul>
                </section>
              </div>
            </>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
