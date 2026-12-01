"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { useTranslations } from "next-intl";
import { Check, Copy } from "lucide-react";
import { FaGithub, FaLinkedinIn, FaTelegram } from "react-icons/fa6";
import { EASE } from "@/constants/animation";
import { contact, socialLinks, type SocialId } from "@/data/contact";
import { MagneticButton } from "@/components/ui/MagneticButton";

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE },
  },
};

const socialIcons: Record<SocialId, ComponentType<{ className?: string }>> = {
  linkedin: FaLinkedinIn,
  github: FaGithub,
  telegram: FaTelegram,
};

export function Contact() {
  const t = useTranslations("Contact");
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">(
    "idle",
  );
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => setCopyState("idle"), 2000);
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden scroll-mt-24 border-t border-white/5 bg-background px-6 py-32 md:px-10"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(59,130,246,0.12),transparent_35%),radial-gradient(circle_at_85%_75%,rgba(139,92,246,0.12),transparent_35%)]"
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="relative mx-auto max-w-6xl"
      >
        <motion.div variants={itemVariants} className="max-w-3xl">
          <span className="text-[11px] font-medium uppercase tracking-[0.25em] text-blue-400">
            {t("eyebrow")}
          </span>
          <h2 className="mt-4 text-5xl font-semibold leading-[1.05] tracking-tight text-zinc-50 md:text-8xl">
            {t("titleStart")}{" "}
            <span className="bg-gradient-to-r from-blue-400 via-violet-400 to-blue-400 bg-clip-text text-transparent">
              {t("titleAccent")}
            </span>{" "}
            {t("titleEnd")}
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 md:text-lg">
            {t("description")}
          </p>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-xs font-medium text-emerald-300">
            <span className="size-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.9)]" />
            {t("availability")}
          </span>

          <a
            href={`mailto:${contact.email}`}
            className="text-sm text-zinc-400 transition-colors duration-300 hover:text-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            {contact.email}
          </a>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="mt-10 flex flex-col gap-3 sm:flex-row"
        >
          {socialLinks.map((social) => {
            const Icon = socialIcons[social.id];

            return (
              <MagneticButton
                key={social.id}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                ariaLabel={t(social.id)}
                className="h-14 border border-white/10 bg-white/5 px-6 text-zinc-50 hover:bg-white/10"
              >
                <Icon className="size-5" aria-hidden />
                {t(social.id)}
              </MagneticButton>
            );
          })}
        </motion.div>

        <motion.div variants={itemVariants} className="relative mt-6 w-fit">
          <button
            type="button"
            onClick={handleCopy}
            aria-label={t("copyEmail")}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 text-sm font-medium text-zinc-300 backdrop-blur-md transition-colors duration-300 hover:border-blue-500/40 hover:text-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            {copyState === "copied" ? (
              <Check className="size-4 text-emerald-400" aria-hidden />
            ) : (
              <Copy className="size-4" aria-hidden />
            )}
            {copyState === "copied"
              ? t("copied")
              : copyState === "failed"
                ? t("copyFailed")
                : t("copyEmail")}
          </button>

          <AnimatePresence>
            {copyState === "copied" && (
              <motion.span
                role="status"
                initial={{ opacity: 0, y: 8, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.9 }}
                transition={{ duration: 0.25, ease: EASE }}
                className="pointer-events-none absolute -top-11 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-emerald-500/20 bg-zinc-900 px-3 py-1 text-xs font-medium text-emerald-300 shadow-lg"
              >
                {t("copied")}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </section>
  );
}
