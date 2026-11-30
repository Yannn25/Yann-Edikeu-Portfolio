"use client";

import Link from "next/link";
import { useI18n } from "@/i18n/I18nProvider";
import { siteLinks } from "@/data/projects";

export function Footer() {
  const { t } = useI18n();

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
          aria-label="Liens externes"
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

        <p className="font-display text-xl leading-none text-ink-muted">
          {t.footer.rights}
        </p>
      </div>
    </footer>
  );
}
