"use client";

import { useEffect, useRef, useState } from "react";
import { motion, type Variants } from "framer-motion";
import { useTranslations } from "next-intl";
import { Copy, Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn, FaTelegram } from "react-icons/fa6";
import { EASE } from "@/constants/animation";
import { contact } from "@/data/contact";

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

const socials = [
  { id: "linkedin", href: "https://www.linkedin.com/in/viktoriya-tiurne-558716263/", Icon: FaLinkedinIn },
  { id: "github", href: "https://github.com/vikatiurne", Icon: FaGithub },
  { id: "telegram", href: "https://t.me/tiurne", Icon: FaTelegram },
] as const;

export function Contact() {
  const t = useTranslations("Contact");
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => { if (timeoutRef.current) clearTimeout(timeoutRef.current); }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-32 px-4 py-20 md:py-28">
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="mx-auto max-w-6xl rounded-3xl border border-[var(--surface-border)] bg-[linear-gradient(135deg,var(--card-gradient-from),var(--card-gradient-to))] p-6 sm:p-8 md:p-10"
      >
        <div className="grid gap-8 lg:grid-cols-12">
          <motion.div variants={item} className="lg:col-span-7">
            <p className="font-mono text-[11px] text-[var(--muted)]">{t("eyebrow")}</p>
            <h2 className="mt-4 max-w-xl text-3xl font-bold tracking-tight text-[var(--foreground)] md:text-5xl">
              {t("title")}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--muted)]">
              {t("description")}
            </p>
          </motion.div>

          <motion.div
            variants={item}
            className="rounded-2xl border border-[var(--surface-border)] bg-[var(--inner-bg)] p-5 text-center lg:col-span-5"
          >
            <div className="mx-auto flex max-w-sm flex-col items-center gap-3 rounded-xl border border-[var(--surface-border)] bg-[var(--card-bg)] px-4 py-5">
              <div className="flex min-w-0 items-center gap-2">
                <Mail className="size-4 shrink-0 text-[var(--muted)]" />
                <span className="truncate font-mono text-sm text-[var(--foreground)]">
                  {contact.email}
                </span>
              </div>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-gradient-to-r from-[var(--gradient-from)] to-[var(--gradient-to)] px-3 py-1.5 text-[12px] font-medium text-[var(--accent-foreground)] transition duration-200 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <Copy className="size-3.5" />
                {copied ? t("copied") : t("copyEmail")}
              </button>
            </div>

            <div className="mx-auto mt-3 grid max-w-sm grid-cols-3 gap-2">
              {socials.map(({ id, href, Icon }) => (
                <a
                  key={id}
                  href={href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-[var(--surface-border)] px-2 py-3 text-sm text-[var(--foreground)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                >
                  <Icon className="size-4" />
                  <span className="hidden sm:inline">{t(id)}</span>
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
