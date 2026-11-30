"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useI18n } from "@/i18n/I18nProvider";

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const { t } = useI18n();
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const words = t.hero.tagline.split(" ");

  return (
    <section
      ref={sectionRef}
      className="relative mx-auto grid max-w-content items-center gap-10 px-5 pb-20 pt-14 sm:px-8 md:min-h-[88vh] md:grid-cols-[1.1fr_1fr] md:gap-14 md:pt-6"
    >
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
          <Link
            href="/contact/"
            className="rounded-full border border-line px-7 py-2.5 font-display text-2xl leading-none text-ink transition-colors hover:border-accent hover:text-accent"
          >
            {t.hero.ctaContact}
          </Link>
          <span className="font-hand text-lg text-ink-muted">
            {t.hero.location}
          </span>
        </motion.div>
      </div>

      <motion.div
        initial={reduce ? false : { opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.3, ease }}
        style={reduce ? undefined : { y: imageY }}
        className="relative"
      >
        <div className="overflow-hidden rounded-xl border border-line bg-surface shadow-[0_18px_50px_-24px_rgba(10,30,80,0.45)]">
          <div style={{ transform: "scale(1.06)" }}>
            <Image
              src="/images/hero-night-sea.jpg"
              alt={t.hero.imageAlt}
              width={1350}
              height={756}
              priority
              sizes="(min-width: 768px) 45vw, 100vw"
              className="h-auto w-full"
            />
          </div>
        </div>
        <p
          className="mt-3 text-right font-hand text-lg text-ink-muted"
          aria-hidden="true"
        >
          « {t.loader.caption} »
        </p>
      </motion.div>
    </section>
  );
}
