"use client";

import { motion, type Variants } from "framer-motion";
import { useTranslations } from "next-intl";
import {
  ArrowRight,
  BarChart3,
  Columns3,
  Layers3,
  type LucideIcon,
  ShieldCheck,
  ShoppingCart,
  Wallet,
  Warehouse,
} from "lucide-react";
import { EASE } from "@/constants/animation";
import {
  erpArchitecture,
  erpModules,
  type ErpArchitectureId,
  type ErpModuleId,
} from "@/data/erp-case-study";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { cn } from "@/lib/utils";

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE },
  },
};

const moduleIcons: Record<ErpModuleId, LucideIcon> = {
  warehouse: Warehouse,
  procurement: ShoppingCart,
  finance: Wallet,
  reports: BarChart3,
};

const architectureIcons: Record<ErpArchitectureId, LucideIcon> = {
  columns: Columns3,
  roles: ShieldCheck,
  drawer: Layers3,
};

const moduleAccents = {
  blue: "border-blue-500/20 bg-blue-500/10 text-blue-300",
  violet: "border-violet-500/20 bg-violet-500/10 text-violet-300",
  emerald: "border-emerald-500/20 bg-emerald-500/10 text-emerald-300",
  amber: "border-amber-500/20 bg-amber-500/10 text-amber-300",
} as const;

const architectureAccents = {
  blue: "border-blue-500/20 bg-blue-500/10 text-blue-300",
  violet: "border-violet-500/20 bg-violet-500/10 text-violet-300",
  emerald: "border-emerald-500/20 bg-emerald-500/10 text-emerald-300",
} as const;

function MetricCard({
  title,
  beforeLabel,
  afterLabel,
  linesLabel,
  before,
  after,
  reduction,
  reductionLabel,
  barWidth,
}: {
  title: string;
  beforeLabel: string;
  afterLabel: string;
  linesLabel: string;
  before: number;
  after: number;
  reduction: number;
  reductionLabel: string;
  barWidth: number;
}) {
  return (
    <motion.article
      variants={itemVariants}
      className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-md md:p-8"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute -right-20 -top-20 size-56 rounded-full bg-gradient-to-br from-blue-500/20 via-violet-500/10 to-transparent blur-3xl"
      />

      <div className="relative flex items-start justify-between gap-4">
        <h3 className="text-sm font-medium text-zinc-300">{title}</h3>
        <span className="shrink-0 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
          -<AnimatedNumber value={reduction} />%
        </span>
      </div>

      <div className="relative mt-10 flex flex-wrap items-end gap-x-5 gap-y-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-zinc-500">
            {beforeLabel}
          </p>
          <p className="mt-2 text-2xl font-medium text-zinc-500 line-through decoration-zinc-600">
            <AnimatedNumber value={before} />
            <span className="ml-1 text-sm font-normal no-underline">
              {linesLabel}
            </span>
          </p>
        </div>

        <ArrowRight className="mb-2 size-5 text-zinc-600" aria-hidden />

        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-zinc-500">
            {afterLabel}
          </p>
          <p className="mt-2 text-5xl font-semibold tracking-tight text-zinc-50">
            <AnimatedNumber value={after} />
            <span className="ml-2 text-sm font-normal text-zinc-500">
              {linesLabel}
            </span>
          </p>
        </div>
      </div>

      <div className="relative mt-8 h-1.5 overflow-hidden rounded-full bg-white/5">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${barWidth}%` }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.4, ease: EASE }}
          className="h-full rounded-full bg-gradient-to-r from-blue-500 to-violet-500"
        />
      </div>

      <p className="relative mt-3 text-xs text-zinc-500">{reductionLabel}</p>
    </motion.article>
  );
}

export function ERPCaseStudy() {
  const t = useTranslations("ERPCaseStudy");

  return (
    <section
      id="erp-case-study"
      className="relative overflow-hidden border-t border-white/5 bg-surface/20 px-6 py-32 md:px-10"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[length:64px_64px] opacity-60"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 size-[520px] -translate-x-1/2 rounded-full bg-blue-500/10 blur-[120px]"
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="relative mx-auto max-w-6xl"
      >
        <motion.div variants={itemVariants} className="max-w-3xl">
          <span className="text-[11px] font-medium uppercase tracking-[0.25em] text-violet-400">
            {t("eyebrow")}
          </span>
          <h2 className="mt-4 text-4xl font-semibold leading-tight tracking-tight text-zinc-50 md:text-6xl">
            {t("title")}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-zinc-400 md:text-lg">
            {t("description")}
          </p>
        </motion.div>

        <div className="mt-14 grid gap-4 md:grid-cols-2">
          <MetricCard
            title={t("metrics.codeTitle")}
            beforeLabel={t("metrics.before")}
            afterLabel={t("metrics.after")}
            linesLabel={t("metrics.lines")}
            before={14000}
            after={9000}
            reduction={35}
            reductionLabel={t("metrics.codeReduction")}
            barWidth={35}
          />
          <MetricCard
            title={t("metrics.drawerTitle")}
            beforeLabel={t("metrics.before")}
            afterLabel={t("metrics.after")}
            linesLabel={t("metrics.lines")}
            before={4200}
            after={1500}
            reduction={65}
            reductionLabel={t("metrics.drawerReduction")}
            barWidth={65}
          />
        </div>

        <motion.div variants={itemVariants} className="mt-24">
          <div className="max-w-2xl">
            <h3 className="text-2xl font-semibold tracking-tight text-zinc-50 md:text-4xl">
              {t("modules.title")}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400 md:text-base">
              {t("modules.description")}
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {erpModules.map((module) => {
              const Icon = moduleIcons[module.id];

              return (
                <motion.article
                  key={module.id}
                  variants={itemVariants}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-md transition-transform duration-500 hover:-translate-y-1 md:p-6"
                >
                  <span
                    className={cn(
                      "inline-flex rounded-xl border p-2",
                      moduleAccents[module.accent],
                    )}
                  >
                    <Icon className="size-5" aria-hidden />
                  </span>

                  <h4 className="mt-6 text-lg font-semibold text-zinc-50">
                    {t(`modules.items.${module.id}.title`)}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {t(`modules.items.${module.id}.description`)}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="mt-24">
          <div className="max-w-2xl">
            <h3 className="text-2xl font-semibold tracking-tight text-zinc-50 md:text-4xl">
              {t("architecture.title")}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400 md:text-base">
              {t("architecture.description")}
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {erpArchitecture.map((item) => {
              const Icon = architectureIcons[item.id];

              return (
                <motion.article
                  key={item.id}
                  variants={itemVariants}
                  className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-md transition-colors duration-500 hover:border-white/20 md:p-8"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className={cn(
                        "inline-flex rounded-xl border p-2",
                        architectureAccents[item.accent],
                      )}
                    >
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <span className="text-3xl font-semibold tracking-tight text-zinc-50">
                      {item.value}
                    </span>
                  </div>

                  <h4 className="mt-8 text-lg font-semibold text-zinc-50">
                    {t(`architecture.items.${item.id}.title`)}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {t(`architecture.items.${item.id}.description`)}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="mt-12 flex flex-col gap-5 rounded-3xl border border-blue-500/20 bg-gradient-to-r from-blue-500/10 via-violet-500/10 to-transparent p-6 backdrop-blur-md md:flex-row md:items-center md:justify-between md:p-8"
        >
          <div>
            <h3 className="text-xl font-semibold text-zinc-50">
              {t("outcome.title")}
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-300">
              {t("outcome.description")}
            </p>
          </div>

          <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-blue-400/30 bg-blue-500/10 text-blue-300">
            <ArrowRight className="size-5" aria-hidden />
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}
