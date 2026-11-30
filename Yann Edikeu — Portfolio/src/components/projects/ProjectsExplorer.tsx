"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "@/components/ui/Icons";
import { archiveProjects, featuredProjects, type Category } from "@/data/projects";
import { useI18n } from "@/i18n/I18nProvider";

type Filter = "all" | Category;

const filters: Filter[] = ["all", "web", "data", "game", "tool"];

export function ProjectsExplorer() {
  const { t } = useI18n();
  const reduce = useReducedMotion();
  const [filter, setFilter] = useState<Filter>("all");

  const featured = useMemo(
    () =>
      featuredProjects.filter(
        (project) => filter === "all" || project.category === filter,
      ),
    [filter],
  );
  const archive = useMemo(
    () =>
      archiveProjects.filter(
        (project) => filter === "all" || project.category === filter,
      ),
    [filter],
  );

  return (
    <div className="mx-auto max-w-content px-5 py-14 sm:px-8 md:py-20">
      <h1
        className="font-display font-bold leading-none text-ink"
        style={{ fontSize: "var(--fs-hero)" }}
      >
        {t.projectsPage.title}
      </h1>
      <p className="mt-3 max-w-xl text-ink-muted">{t.projectsPage.lead}</p>

      <div
        className="mt-10 flex flex-wrap gap-2"
        role="group"
        aria-label={t.projectsPage.title}
      >
        {filters.map((key) => {
          const active = filter === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              aria-pressed={active}
              className={`rounded-full border px-5 py-1.5 font-display text-2xl leading-none transition-colors ${
                active
                  ? "border-accent bg-accent text-bg"
                  : "border-line text-ink-muted hover:border-accent hover:text-accent"
              }`}
            >
              {t.projectsPage.filters[key]}
            </button>
          );
        })}
      </div>

      {featured.length > 0 ? (
        <motion.ul
          key={`featured-${filter}`}
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="mt-10 grid gap-4 sm:grid-cols-2"
        >
          {featured.map((project) => {
            const copy = t.projects[project.slug as keyof typeof t.projects];
            return (
              <li key={project.slug}>
                <Link
                  href={`/projects/${project.slug}/`}
                  className="project-card group flex h-full flex-col rounded-lg p-6 md:p-7"
                >
                  <div className="flex items-start justify-between gap-4">
                    <h2 className="font-display text-3xl font-bold leading-none text-ink transition-colors group-hover:text-accent">
                      {copy.name}
                    </h2>
                    <span className="shrink-0 rounded-full bg-accent-soft px-3 py-0.5 font-hand text-base text-accent">
                      {t.projectsPage.selectedBadge}
                    </span>
                  </div>
                  <p
                    className="mt-3 text-ink-muted"
                    style={{ fontSize: "var(--fs-sm)" }}
                  >
                    {copy.short}
                  </p>
                  <div className="mt-auto flex items-center justify-between pt-8">
                    <span className="font-display text-lg leading-none text-ink-muted">
                      {project.year}
                    </span>
                    <span className="inline-flex items-center gap-2 font-display text-xl leading-none text-accent">
                      {t.selected.discover}
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </motion.ul>
      ) : null}

      {archive.length > 0 ? (
        <motion.ul
          key={`archive-${filter}`}
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {archive.map((project) => (
            <li key={project.key}>
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="project-card group flex h-full flex-col rounded-lg p-5"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-2xl font-bold leading-none text-ink transition-colors group-hover:text-accent">
                    {project.name}
                  </h3>
                  <span className="font-hand text-base leading-none text-ink-muted">
                    {project.year}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-snug text-ink-muted">
                  {t.archive[project.key as keyof typeof t.archive]}
                </p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-5 font-display text-lg leading-none text-accent">
                  GitHub
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </a>
            </li>
          ))}
        </motion.ul>
      ) : null}

      {featured.length === 0 && archive.length === 0 ? (
        <p className="mt-12 text-ink-muted">—</p>
      ) : null}
    </div>
  );
}
