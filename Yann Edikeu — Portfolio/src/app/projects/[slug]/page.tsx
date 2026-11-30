import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import {
  featuredProjects,
  getNextProject,
  getProject,
  projectIndex,
} from "@/data/projects";
import { getLang } from "@/i18n/server";
import { messages, type Lang } from "@/i18n/messages";

type Params = { params: Promise<{ slug: string }> };

type ProjectCopy = {
  name: string;
  short: string;
  context?: string;
  role?: string;
  stack?: string;
  metric?: string;
  long: readonly string[];
};

function copyFor(lang: Lang, slug: string): ProjectCopy {
  return messages[lang].projects[
    slug as keyof (typeof messages)[Lang]["projects"]
  ] as ProjectCopy;
}

export function generateStaticParams() {
  return featuredProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  const lang = await getLang();
  if (!project) return { title: "404" };
  const copy = copyFor(lang, slug);
  return {
    title: copy.name,
    description: copy.short,
  };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const lang = await getLang();
  const t = messages[lang];
  const copy = copyFor(lang, slug);
  const next = getNextProject(slug);
  const nextCopy = next ? copyFor(lang, next.slug) : null;
  const position = projectIndex(slug) + 1;

  const meta: { label: string; value: string }[] = [];
  if (copy.context) {
    meta.push({ label: t.projectDetail.context, value: copy.context });
  }
  if (copy.role) {
    meta.push({ label: t.projectDetail.role, value: copy.role });
  }
  if (copy.stack) {
    meta.push({ label: t.projectDetail.stack, value: copy.stack });
  }
  if (copy.metric) {
    meta.push({ label: t.projectDetail.metric, value: copy.metric });
  }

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
          {copy.name}
        </h1>
        <p
          className="mt-4 max-w-2xl text-ink-muted"
          style={{ fontSize: "var(--fs-lg)" }}
        >
          {copy.short}
        </p>
      </Reveal>

      <Reveal delay={0.08}>
        <dl className="mt-8 grid gap-x-10 gap-y-6 rounded-xl border border-line bg-surface p-6 sm:grid-cols-2">
          {meta.map((item) => (
            <div key={item.label}>
              <dt className="font-hand text-lg text-accent">{item.label}</dt>
              <dd className="mt-1 text-ink">{item.value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <Reveal delay={0.12}>
        <div className="mt-10 overflow-hidden rounded-xl border border-line bg-surface">
          <Image
            src={project.preview}
            alt={copy.name}
            width={1350}
            height={756}
            priority
            unoptimized={project.preview.endsWith(".svg")}
            className="h-auto w-full"
          />
        </div>
      </Reveal>

      <Reveal delay={0.16}>
        <div className="mt-8 max-w-2xl space-y-4 text-ink">
          {copy.long.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-3 rounded-full bg-accent px-7 py-2.5 font-display text-2xl leading-none text-bg transition-colors hover:bg-accent-strong"
        >
          {project.hrefType === "github"
            ? t.projectDetail.code
            : t.projectDetail.visit}
          <ArrowRight className="h-5 w-5" />
        </a>
      </Reveal>

      {next && nextCopy ? (
        <Reveal delay={0.1}>
          <div className="mt-14 border-t border-line pt-8">
            <p className="font-hand text-xl text-accent">
              {t.projectDetail.next}
            </p>
            <Link
              href={`/projects/${next.slug}/`}
              className="group mt-2 inline-flex items-center gap-3 font-display font-bold leading-none text-ink transition-colors hover:text-accent"
              style={{ fontSize: "var(--fs-2xl)" }}
            >
              {nextCopy.name}
              <ArrowRight className="h-6 w-6 transition-transform duration-300 group-hover:translate-x-1.5" />
            </Link>
          </div>
        </Reveal>
      ) : null}
    </article>
  );
}
