"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useI18n } from "@/i18n/I18nProvider";
import { uiFor } from "@/i18n/ui";
import { BoatMark } from "@/components/ui/Icons";

const navItems = [
  { href: "/", key: "home" },
  { href: "/projects/", key: "projects" },
  { href: "/about/", key: "about" },
  { href: "/contact/", key: "contact" },
] as const;

function normalize(path: string) {
  const clean = path.replace(/\/+$/, "");
  return clean === "" ? "/" : clean;
}

function AnimatedBoatMark() {
  const reduce = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, { stiffness: 90, damping: 18, mass: 0.5 });
  const y = useSpring(pointerY, { stiffness: 90, damping: 18, mass: 0.5 });
  const rotate = useTransform(x, [-4, 4], [-5, 5]);

  useEffect(() => {
    if (reduce) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const onMove = (event: PointerEvent) => {
      pointerX.set((event.clientX / window.innerWidth - 0.5) * 8);
      pointerY.set((event.clientY / window.innerHeight - 0.5) * 5);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [pointerX, pointerY, reduce]);

  return (
    <motion.span
      className="inline-flex"
      style={{ x, y, rotate }}
      aria-hidden="true"
    >
      <BoatMark className="h-5 w-7 text-accent" />
    </motion.span>
  );
}

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const { t } = useI18n();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const isDark = resolvedTheme === "dark";
  const label = isDark ? t.nav.themeToLight : t.nav.themeToDark;

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink-muted transition-colors hover:border-accent hover:text-accent"
    >
      {mounted ? (
        isDark ? (
          <Sun className="h-[18px] w-[18px]" aria-hidden="true" />
        ) : (
          <Moon className="h-[18px] w-[18px]" aria-hidden="true" />
        )
      ) : (
        <span className="h-[18px] w-[18px]" />
      )}
    </button>
  );
}

export function Header() {
  const pathname = usePathname();
  const { t, lang, toggleLang } = useI18n();
  const copy = uiFor(lang);
  const [open, setOpen] = useState(false);
  const current = normalize(pathname);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/85 backdrop-blur-md">
      <nav
        className="mx-auto flex h-16 max-w-content items-center justify-between px-5 sm:px-8"
        aria-label={copy.mainNav}
      >
        <Link
          aria-label={t.nav.homeAria}
          className="flex items-center gap-2.5"
          href="/"
        >
          <AnimatedBoatMark />
          <span className="font-display text-3xl font-bold leading-none tracking-wide text-ink">
            Yann Edikeu
          </span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => {
            const active = current === normalize(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative font-display text-2xl leading-none transition-colors hover:text-accent ${
                  active ? "text-accent" : "text-ink"
                }`}
              >
                {t.nav[item.key]}
                {active ? (
                  <span
                    className="absolute -bottom-1.5 left-0 h-0.5 w-full bg-accent"
                    aria-hidden="true"
                  />
                ) : null}
              </Link>
            );
          })}

          <span className="h-5 w-px bg-line" aria-hidden="true" />

          <button
            type="button"
            onClick={toggleLang}
            aria-label={t.nav.langLabel}
            className="font-display text-2xl leading-none text-ink-muted transition-colors hover:text-accent"
          >
            {lang === "fr" ? "EN" : "FR"}
          </button>

          <ThemeToggle />
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <button
            type="button"
            onClick={toggleLang}
            aria-label={t.nav.langLabel}
            className="font-display text-2xl leading-none text-ink-muted"
          >
            {lang === "fr" ? "EN" : "FR"}
          </button>
          <ThemeToggle />
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.nav.menuClose : t.nav.menuOpen}
            onClick={() => setOpen((value) => !value)}
            className="relative flex h-9 w-9 flex-col items-center justify-center gap-[5px] rounded-full border border-line"
          >
            <motion.span
              animate={open ? { rotate: 45, y: 3 } : { rotate: 0, y: 0 }}
              className="block h-px w-4 bg-ink"
            />
            <motion.span
              animate={open ? { rotate: -45, y: -3 } : { rotate: 0, y: 0 }}
              className="block h-px w-4 bg-ink"
            />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="fixed inset-x-0 bottom-0 top-16 z-40 border-t border-line bg-bg px-5 pb-10 pt-6 md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {navItems.map((item) => {
                const active = current === normalize(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`block border-b border-line/60 py-3 font-display text-3xl leading-none ${
                        active ? "text-accent" : "text-ink"
                      }`}
                    >
                      {t.nav[item.key]}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
