import { useTranslations, useLocale } from 'next-intl';
import { getFeaturedProjects } from '@/data/projects';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export function SelectedProjects() {
  const t = useTranslations('Home');
  const locale = useLocale() as 'fr' | 'en';
  const projects = getFeaturedProjects();

  return (
    <section className="py-24 bg-foreground/5">
      <div className="container mx-auto px-6">
        <h2 className="text-5xl md:text-7xl font-dongle font-bold mb-12 text-center">
          {t('projectsTitle')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <Link 
              key={project.slug} 
              href={`/projects/${project.slug}`}
              className={`group relative overflow-hidden rounded-2xl bg-background border border-foreground/10 aspect-video flex flex-col justify-end p-8 transition-transform hover:-translate-y-1 ${index === 0 ? 'md:col-span-2 aspect-[21/9]' : ''}`}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent z-10" />
              
              <div className="relative z-20">
                <h3 className="text-4xl font-dongle font-bold mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-xl font-caveat opacity-80 mb-4 line-clamp-2">
                  {project.shortDescription[locale]}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-foreground/10 rounded-full text-sm font-dongle text-xl">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Hover Overlay */}
              <div className="absolute inset-0 z-30 bg-foreground/95 text-background flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 md:opacity-0 max-md:hidden">
                <span className="text-4xl font-dongle flex items-center gap-2">
                  {t('projectsDiscover')} <ArrowUpRight className="w-8 h-8" />
                </span>
              </div>
              
              {/* Mobile affordance */}
              <div className="absolute top-4 right-4 z-20 md:hidden bg-foreground text-background p-2 rounded-full">
                 <ArrowUpRight className="w-6 h-6" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
