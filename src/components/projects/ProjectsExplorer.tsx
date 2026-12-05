"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "@/components/ui/Icons";
import { ProjectThumb } from "@/components/projects/ProjectThumb";
import { TechnologySelect } from "@/components/projects/TechnologySelect";
import {
  archiveProjects,
  featuredProjects,
  hasTechnology,
  projectTechnologies,
  technologyOptions,
  type Category,
} from "@/data/projects";
import { useI18n } from "@/i18n/I18nProvider";
import { uiFor } from "@/i18n/ui";

type Filter = "all" | Category;
const filters: Filter[] = ["all", "web", "data", "game", "tool"];

export function ProjectsExplorer() {
  const { t, lang } = useI18n();
  const copy = uiFor(lang);
  const reduce = useReducedMotion();
  const [filter, setFilter] = useState<Filter>("all");
  const [technology, setTechnology] = useState("all");

  const featured = useMemo(
    () =>
      featuredProjects.filter(
        (project) =>
          (filter === "all" || project.category === filter) &&
          hasTechnology(project, technology),
      ),
    [filter, technology],
  );
  const archive = useMemo(
    () =>
      archiveProjects.filter(
        (project) =>
          (filter === "all" || project.category === filter) &&
          hasTechnology(project, technology),
      ),
    [filter, technology],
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

      <div className="mt-9 flex flex-wrap gap-2" role="group" aria-label={t.projectsPage.title}>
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

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <label
          id="technology-filter-label"
          className="font-hand text-lg text-ink-muted"
        >
          {copy.technologies}
        </label>
        <TechnologySelect
          value={technology}
          options={technologyOptions}
          allLabel={copy.allTechnologies}
          searchLabel={lang === "fr" ? "Rechercher une technologie" : "Search technologies"}
          emptyLabel={lang === "fr" ? "Aucune technologie trouvée" : "No technologies found"}
          labelledBy="technology-filter-label"
          onChange={setTechnology}
        />
      </div>

      {featured.length > 0 ? (
        <motion.ul
          key={`featured-${filter}-${technology}`}
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="mt-10 grid gap-4 sm:grid-cols-2"
        >
          {featured.map((project) => {
            const text = project.description[lang];
            return (
              <li key={project.slug}>
                <Link
                  href={`/projects/${project.slug}/`}
                  className="project-card group flex h-full flex-col rounded-lg p-5 md:p-6"
                >
                  <div className="mb-4 aspect-[16/9] overflow-hidden rounded-md border border-line bg-surface">
                    <ProjectThumb project={project} name={project.name} />
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <h2 className="font-display text-3xl font-bold leading-none text-ink transition-colors group-hover:text-accent">
                      {project.name}
                    </h2>
                    <span className="shrink-0 rounded-full bg-accent-soft px-3 py-0.5 font-hand text-base text-accent">
                      {t.projectsPage.selectedBadge}
                    </span>
                  </div>
                  {text ? (
                    <p className="mt-3 text-ink-muted" style={{ fontSize: "var(--fs-sm)" }}>
                      {text}
                    </p>
                  ) : null}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {projectTechnologies(project).slice(0, 5).map((tech) => (
                      <span key={tech} className="rounded-full border border-line px-2 py-0.5 text-xs text-ink-muted">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="mt-auto flex items-center justify-between pt-6">
                    <span className="font-display text-lg leading-none text-ink-muted">{project.year}</span>
                    <span className="inline-flex items-center gap-2 font-display text-xl leading-none text-accent">
                      {t.selected.discover}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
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
          key={`archive-${filter}-${technology}`}
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {archive.map((project) => {
            const text = project.description[lang];
            return (
              <li key={project.slug}>
                <a
                  href={project.repository ?? project.liveUrl ?? "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-card group flex h-full flex-col rounded-lg p-5"
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-2xl font-bold leading-none text-ink transition-colors group-hover:text-accent">
                      {project.name}
                    </h3>
                    <span className="font-hand text-base leading-none text-ink-muted">{project.year}</span>
                  </div>
                  {text ? <p className="mt-2 text-sm leading-snug text-ink-muted">{text}</p> : null}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {projectTechnologies(project).slice(0, 4).map((tech) => (
                      <span key={tech} className="rounded-full border border-line px-2 py-0.5 text-[11px] text-ink-muted">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-5 font-display text-lg leading-none text-accent">
                    {project.repositoryVisibility === "private" ? copy.repository : "GitHub"}
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </a>
              </li>
            );
          })}
        </motion.ul>
      ) : null}
    </div>
  );
}
