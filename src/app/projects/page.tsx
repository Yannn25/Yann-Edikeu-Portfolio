import { getFeaturedProjects, getArchiveProjects } from "@/data/projects";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";

export default async function ProjectsPage() {
  const locale = (await getLocale()) as "fr" | "en";
  const t = await getTranslations("Projects");
  
  const featured = getFeaturedProjects();
  const archive = getArchiveProjects();

  return (
    <div className="min-h-screen pt-12 pb-16 px-4 md:px-8 max-w-6xl mx-auto flex flex-col gap-16">
      <header className="flex flex-col gap-4">
        <h1 className="text-6xl md:text-8xl font-bold font-dongle leading-none">
          {t('title')}
        </h1>
        <p className="text-xl md:text-2xl text-foreground/80 max-w-2xl font-caveat">
          {t('description')}
        </p>
      </header>

      <section>
        <h2 className="text-4xl md:text-5xl font-bold font-dongle mb-8 border-b border-border pb-4">
          {t('featuredTitle')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {featured.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group flex flex-col gap-4 p-6 bg-secondary/5 border border-border rounded-xl hover:bg-secondary/10 transition-colors"
            >
              <div className="flex justify-between items-start">
                <h3 className="text-3xl font-bold font-dongle group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <ArrowUpRight className="w-6 h-6 text-foreground/50 group-hover:text-primary transition-colors" />
              </div>
              <p className="text-foreground/80">
                {project.shortDescription[locale]}
              </p>
              <div className="flex flex-wrap gap-2 mt-auto pt-4">
                {project.tags.map(tag => (
                  <span key={tag} className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full font-medium">
                    {tag}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-4xl md:text-5xl font-bold font-dongle mb-8 border-b border-border pb-4">
          {t('archiveTitle')}
        </h2>
        <div className="flex flex-col gap-4">
          {archive.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group flex flex-col md:flex-row md:items-center gap-2 md:gap-8 p-4 md:p-6 border border-border/50 hover:bg-secondary/5 transition-colors rounded-lg"
            >
              <h3 className="text-2xl font-bold font-dongle min-w-[200px] group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <p className="text-foreground/70 flex-grow text-sm md:text-base">
                {project.shortDescription[locale]}
              </p>
              <div className="hidden md:flex flex-wrap gap-2 min-w-[250px] justify-end">
                {project.tags.slice(0, 3).map(tag => (
                  <span key={tag} className="text-xs px-2 py-1 bg-primary/5 text-foreground/70 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
              <ArrowUpRight className="w-5 h-5 text-foreground/30 group-hover:text-primary transition-colors hidden md:block" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
