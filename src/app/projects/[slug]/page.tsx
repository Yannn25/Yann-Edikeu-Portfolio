import { getAllProjects } from "@/data/projects";
import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Code } from "lucide-react";

export async function generateStaticParams() {
  const projects = getAllProjects();
  return projects.map((p) => ({
    slug: p.slug,
  }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = await params;
  const project = getAllProjects().find((p) => p.slug === resolvedParams.slug);

  if (!project) {
    notFound();
  }

  const locale = (await getLocale()) as "fr" | "en";
  const t = await getTranslations("ProjectDetail");

  return (
    <div className="min-h-screen pt-8 pb-16 px-4 md:px-8 max-w-4xl mx-auto flex flex-col gap-12">
      <Link 
        href="/projects"
        className="inline-flex items-center gap-2 text-foreground/60 hover:text-primary transition-colors w-fit font-medium"
      >
        <ArrowLeft className="w-4 h-4" />
        {t('backToProjects')}
      </Link>

      <header className="flex flex-col gap-6">
        <h1 className="text-5xl md:text-7xl font-bold font-dongle leading-none">
          {project.title}
        </h1>
        <p className="text-2xl font-caveat text-primary">
          {project.shortDescription[locale]}
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="md:col-span-2 flex flex-col gap-8">
          <section className="prose prose-lg dark:prose-invert">
            <p className="text-lg leading-relaxed text-foreground/80">
              {project.description[locale]}
            </p>
          </section>

          {(project.context || project.metrics) && (
            <div className="flex flex-col gap-4 p-6 bg-secondary/5 rounded-xl border border-border">
              {project.context && (
                <div>
                  <h3 className="text-xl font-dongle font-bold mb-1 text-foreground/60 uppercase tracking-wider">{t('context')}</h3>
                  <p>{project.context[locale]}</p>
                </div>
              )}
              {project.metrics && (
                <div>
                  <h3 className="text-xl font-dongle font-bold mb-1 text-foreground/60 uppercase tracking-wider">{t('metrics')}</h3>
                  <p>{project.metrics[locale]}</p>
                </div>
              )}
            </div>
          )}
        </div>

        <aside className="flex flex-col gap-8">
          <div>
            <h3 className="text-2xl font-bold font-dongle mb-4 border-b border-border pb-2">
              {t('tags')}
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.tags.map(tag => (
                <span key={tag} className="text-sm px-3 py-1.5 bg-primary/10 text-primary rounded-full font-medium">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {(project.link || project.github) && (
            <div className="flex flex-col gap-3">
              {project.link && (
                <a 
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
                >
                  {t('visitProject')}
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
              {project.github && (
                <a 
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-6 py-3 border border-border hover:bg-secondary/10 rounded-lg font-medium transition-colors"
                >
                  <Code className="w-4 h-4" />
                  {t('viewGithub')}
                </a>
              )}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
