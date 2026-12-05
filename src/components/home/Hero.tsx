"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useI18n } from "@/i18n/I18nProvider";
import { HeroBoat } from "@/components/home/HeroBoat";
import { ContactButton } from "@/components/contact/ContactDialog";

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const { t } = useI18n();
  const reduce = useReducedMotion();
  const words = t.hero.tagline.split(" ");

  return (
    <section className="relative mx-auto grid max-w-content items-center gap-10 px-5 pb-20 pt-14 sm:px-8 md:min-h-[88vh] md:grid-cols-[1.1fr_1fr] md:gap-14 md:pt-6">
      <div>
        <motion.p
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="font-hand text-xl text-ink-muted"
        >
          {t.hero.fields.join(" · ")}
        </motion.p>

        <h1
          className="mt-2 font-display font-bold leading-[0.82] text-ink"
          style={{ fontSize: "var(--fs-hero)" }}
        >
          <motion.span
            className="block"
            initial={reduce ? false : { opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
          >
            {t.hero.name}
          </motion.span>
        </h1>

        <p
          className="mt-3 font-display font-light leading-[0.95] text-accent"
          style={{ fontSize: "var(--fs-2xl)" }}
          aria-label={t.hero.tagline}
        >
          {words.map((word, index) => (
            <motion.span
              key={`${word}-${index}`}
              aria-hidden="true"
              className="inline-block whitespace-pre"
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.25 + index * 0.08,
                ease,
              }}
            >
              {word}
              {index < words.length - 1 ? " " : ""}
            </motion.span>
          ))}
        </p>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7, ease }}
          className="mt-6 max-w-lg text-ink-muted"
        >
          {t.hero.intro}
        </motion.p>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.85, ease }}
          className="mt-8 flex flex-wrap items-center gap-4"
        >
          <Link
            href="/projects/"
            className="rounded-full bg-accent px-7 py-2.5 font-display text-2xl leading-none text-bg transition-colors hover:bg-accent-strong"
          >
            {t.hero.ctaProjects}
          </Link>
          <ContactButton className="rounded-full border border-line px-7 py-2.5 font-display text-2xl leading-none text-ink transition-colors hover:border-accent hover:text-accent">
            {t.hero.ctaContact}
          </ContactButton>
          <span className="font-hand text-lg text-ink-muted">
            {t.hero.location}
          </span>
        </motion.div>
      </div>

      <motion.div
        initial={reduce ? false : { opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.3, ease }}
        className="relative"
      >
        <HeroBoat />
      </motion.div>
    </section>
  );
}
