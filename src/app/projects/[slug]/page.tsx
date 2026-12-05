import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "@/components/ui/Icons";
import { ProjectThumb } from "@/components/projects/ProjectThumb";
import { Reveal } from "@/components/ui/Reveal";
import {
  featuredProjects,
  getNextProject,
  getProject,
  projectIndex,
  projectTechnologies,
} from "@/data/projects";
import { getLang } from "@/i18n/server";
import { uiFor } from "@/i18n/ui";
import { messages } from "@/i18n/messages";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return featuredProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  const lang = await getLang();
  if (!project) return { title: "404" };
  return {
    title: project.name,
    description: project.description[lang],
  };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const lang = await getLang();
  const t = messages[lang];
  const copy = uiFor(lang);
  const next = getNextProject(slug);
  const text = project.description[lang];
  const technologies = projectTechnologies(project);
  const position = projectIndex(slug) + 1;
  const primaryHref = project.liveUrl ?? project.repository;

  return (
    <article className="mx-auto max-w-content px-5 py-14 sm:px-8 md:py-20">
      <Reveal>
        <Link
          href="/projects/"
          className="inline-flex items-center gap-2 font-display text-xl leading-none text-ink-muted transition-colors hover:text-accent"
        >
          <ArrowLeft className="h-4 w-4" />
          {t.projectDetail.back}
        </Link>

        <p className="mt-8 font-hand text-xl text-accent">
          {String(position).padStart(2, "0")} — {project.year}
        </p>
        <h1
          className="mt-1 max-w-3xl font-display font-bold leading-[0.85] text-ink"
          style={{ fontSize: "var(--fs-hero)" }}
        >
          {project.name}
        </h1>
        {text ? (
          <p className="mt-4 max-w-2xl text-ink-muted" style={{ fontSize: "var(--fs-lg)" }}>
            {text}
          </p>
        ) : null}
      </Reveal>

      <Reveal delay={0.06}>
        <div className="mt-8 flex flex-wrap gap-2">
          {technologies.map((tech) => (
            <span key={tech} className="rounded-full border border-line bg-surface px-3 py-1 text-sm text-ink">
              {tech}
            </span>
          ))}
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="mt-8 aspect-[16/9] overflow-hidden rounded-xl border border-line bg-surface">
          <ProjectThumb project={project} name={project.name} />
        </div>
      </Reveal>

      {project.context || project.metric ? (
        <Reveal delay={0.12}>
          <dl className="mt-8 grid gap-x-10 gap-y-5 rounded-xl border border-line bg-surface p-6 sm:grid-cols-2">
            {project.context ? (
              <div>
                <dt className="font-hand text-lg text-accent">{t.projectDetail.context}</dt>
                <dd className="mt-1 text-ink">{project.context[lang]}</dd>
              </div>
            ) : null}
            {project.metric ? (
              <div>
                <dt className="font-hand text-lg text-accent">{t.projectDetail.metric}</dt>
                <dd className="mt-1 text-ink">{project.metric[lang]}</dd>
              </div>
            ) : null}
          </dl>
        </Reveal>
      ) : null}

      <Reveal delay={0.14}>
        <dl className="mt-6 grid gap-4 rounded-xl border border-line bg-surface p-6 sm:grid-cols-3">
          <div>
            <dt className="font-hand text-lg text-accent">{copy.year}</dt>
            <dd className="mt-1 text-ink">{project.year}</dd>
          </div>
          <div>
            <dt className="font-hand text-lg text-accent">{copy.repository}</dt>
            <dd className="mt-1 text-ink">
              {project.repositoryVisibility === "private" ? t.projectsPage.noLink : "GitHub"}
            </dd>
          </div>
          {project.license ? (
            <div>
              <dt className="font-hand text-lg text-accent">{copy.license}</dt>
              <dd className="mt-1 text-ink">{project.license}</dd>
            </div>
          ) : null}
        </dl>

        {primaryHref ? (
          <a
            href={primaryHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-accent px-7 py-2.5 font-display text-2xl leading-none text-bg transition-colors hover:bg-accent-strong"
          >
            {project.liveUrl ? copy.visitSite : copy.viewRepository}
            <ArrowRight className="h-5 w-5" />
          </a>
        ) : null}
      </Reveal>

      {next ? (
        <Reveal delay={0.1}>
          <div className="mt-14 border-t border-line pt-8">
            <p className="font-hand text-xl text-accent">{t.projectDetail.next}</p>
            <Link
              href={`/projects/${next.slug}/`}
              className="group mt-2 inline-flex items-center gap-3 font-display font-bold leading-none text-ink transition-colors hover:text-accent"
              style={{ fontSize: "var(--fs-2xl)" }}
            >
              {next.name}
              <ArrowRight className="h-6 w-6 transition-transform group-hover:translate-x-1.5" />
            </Link>
          </div>
        </Reveal>
      ) : null}
    </article>
  );
}
