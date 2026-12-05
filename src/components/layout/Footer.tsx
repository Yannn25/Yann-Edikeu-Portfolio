"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { uiFor } from "@/i18n/ui";
import { siteLinks } from "@/data/projects";
import { useCrownEgg } from "@/components/crown/CrownEasterEgg";

export function Footer() {
  const { t, lang } = useI18n();
  const copy = uiFor(lang);
  const { openCrown } = useCrownEgg();
  const [time, setTime] = useState("");

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat(
      lang === "fr" ? "fr-FR" : "en-GB",
      {
        timeZone: "Europe/Paris",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      },
    );
    const update = () => setTime(formatter.format(new Date()));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, [lang]);

  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-content flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-3xl font-bold leading-none text-ink">
            Yann Edikeu
          </p>
          <p className="mt-1 font-hand text-lg text-ink-muted">
            {t.hero.tagline}
          </p>
        </div>

        <nav
          aria-label={copy.externalLinks}
          className="flex flex-wrap items-center gap-x-6 gap-y-2"
        >
          <Link
            href={siteLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="font-display text-2xl leading-none text-ink-muted transition-colors hover:text-accent"
          >
            GitHub
          </Link>
          <Link
            href={siteLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="font-display text-2xl leading-none text-ink-muted transition-colors hover:text-accent"
          >
            LinkedIn
          </Link>
          <Link
            href={`mailto:${siteLinks.email}`}
            className="font-display text-2xl leading-none text-ink-muted transition-colors hover:text-accent"
          >
            {siteLinks.email}
          </Link>
        </nav>

        <div className="flex flex-col gap-2 md:items-end">
          <p className="font-display text-xl leading-none text-ink-muted">
            {t.footer.rights}
          </p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-hand text-sm leading-none text-ink-muted/75">
            <button
              type="button"
              onClick={() => openCrown("paris")}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
            >
              <span className="h-1 w-1 rounded-full bg-accent/70" />
              {copy.footerLocation}
            </button>
            <span aria-hidden="true" className="text-line">
              ·
            </span>
            <p className="flex items-center gap-1.5">
              <span>{copy.footerTime}</span>
              <span aria-hidden="true">:</span>
              <time suppressHydrationWarning className="tabular-nums">
                {time || "--:--:--"}
              </time>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
