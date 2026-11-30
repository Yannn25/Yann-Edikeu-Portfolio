import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/home/Hero";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowRight } from "@/components/ui/Icons";
import { featuredProjects } from "@/data/projects";
import { getDict } from "@/i18n/server";

export default async function HomePage() {
  const t = await getDict();

  return (
    <div>
      <Hero />

      <section className="mx-auto max-w-content px-5 py-16 sm:px-8 md:py-24">
        <Reveal>
          <p className="font-hand text-xl text-accent">{t.manifesto.eyebrow}</p>
          <p
            className="mt-4 max-w-3xl font-display font-light leading-[1.05] text-ink"
            style={{ fontSize: "var(--fs-xl)" }}
          >
            {t.manifesto.text}
          </p>
        </Reveal>
      </section>

      <div className="rule mx-auto max-w-content" role="presentation" />

      <section className="mx-auto max-w-content px-5 py-16 sm:px-8 md:py-24">
        <Reveal>
          <div className="flex items-baseline justify-between gap-4">
            <div>
              <p className="font-hand text-xl text-accent">
                {t.selected.eyebrow}
              </p>
              <h2
                className="mt-1 font-display font-bold leading-none text-ink"
                style={{ fontSize: "var(--fs-2xl)" }}
              >
                {t.selected.title}
              </h2>
            </div>
          </div>
        </Reveal>

        <ul className="mt-8 space-y-4">
          {featuredProjects.map((project, index) => {
            const copy =
              t.projects[project.slug as keyof typeof t.projects];
            return (
              <li className="relative" key={project.slug}>
                <Reveal delay={index * 0.04}>
                  <Link
                    href={`/projects/${project.slug}/`}
                    aria-label={`${copy.name} — ${t.selected.discover}`}
                    className="project-card group relative block rounded-lg px-5 py-6 sm:px-8 sm:py-7"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span
                        className="font-hand text-xl text-ink-muted"
                        aria-hidden="true"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div className="min-w-0 flex-1">
                        <h3
                          className="font-display font-bold leading-[0.9] text-ink transition-colors group-hover:text-accent"
                          style={{ fontSize: "var(--fs-2xl)" }}
                        >
                          {copy.name}
                        </h3>
                        <p
                          className="mt-1 hidden max-w-md text-sm leading-snug text-ink-muted sm:block"
                          style={{ fontSize: "var(--fs-sm)" }}
                        >
                          {copy.short}
                        </p>
                      </div>
                      <span className="hidden shrink-0 font-display text-xl leading-none text-ink-muted sm:block">
                        {project.year}
                      </span>
                    </div>

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute right-6 top-1/2 z-10 hidden w-72 -translate-y-1/2 rotate-[-2deg] scale-95 opacity-0 shadow-[0_24px_60px_-20px_rgba(8,25,70,0.55)] transition-all duration-300 ease-out group-hover:rotate-0 group-hover:scale-100 group-hover:opacity-100 lg:block"
                    >
                      <div className="overflow-hidden rounded-lg border border-line bg-surface">
                        <Image
                          alt=""
                          loading="lazy"
                          width={576}
                          height={360}
                          unoptimized={project.preview.endsWith(".svg")}
                          className="h-44 w-full object-cover object-top"
                          src={project.preview}
                        />
                        <div className="flex items-center justify-between px-4 py-2.5 text-accent">
                          <span className="font-display text-xl leading-none">
                            {t.selected.discover}
                          </span>
                          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 lg:hidden">
                      <div className="overflow-hidden rounded-lg border border-line">
                        <Image
                          alt=""
                          loading="lazy"
                          width={576}
                          height={360}
                          unoptimized={project.preview.endsWith(".svg")}
                          className="h-40 w-full object-cover object-top"
                          src={project.preview}
                        />
                      </div>
                      <span className="mt-3 inline-flex items-center gap-2 font-display text-xl leading-none text-accent">
                        {t.selected.discover}
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              </li>
            );
          })}
        </ul>

        <Reveal className="mt-12">
          <div className="flex flex-col items-start gap-2">
            <p className="font-hand text-xl text-ink-muted">
              {t.selected.archiveTitle}
            </p>
            <Link
              className="group inline-flex items-center gap-3 font-display font-bold leading-none text-accent transition-colors hover:text-accent-strong"
              style={{ fontSize: "var(--fs-xl)" }}
              href="/projects/"
            >
              {t.selected.archiveCta}
              <ArrowRight className="h-6 w-6 transition-transform duration-300 group-hover:translate-x-1.5" />
            </Link>
          </div>
        </Reveal>
      </section>

      <div className="rule mx-auto max-w-content" role="presentation" />

      <section className="mx-auto grid max-w-content gap-8 px-5 py-16 sm:px-8 md:grid-cols-[1fr_1fr] md:py-24">
        <Reveal>
          <p className="font-hand text-xl text-accent">
            {t.aboutTeaser.eyebrow}
          </p>
          <h2
            className="mt-1 font-display font-bold leading-[0.9] text-ink"
            style={{ fontSize: "var(--fs-2xl)" }}
          >
            {t.aboutTeaser.title}
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-ink-muted">{t.aboutTeaser.text}</p>
          <Link
            className="mt-5 inline-block rounded-full border border-line px-6 py-2 font-display text-2xl leading-none text-ink transition-colors hover:border-accent hover:text-accent"
            href="/about/"
          >
            {t.aboutTeaser.cta}
          </Link>
        </Reveal>
      </section>

      <section className="border-t border-line bg-surface">
        <div className="mx-auto max-w-content px-5 py-20 text-center sm:px-8 md:py-28">
          <Reveal>
            <h2
              className="mx-auto max-w-2xl font-display font-bold leading-[0.9] text-ink"
              style={{ fontSize: "var(--fs-2xl)" }}
            >
              {t.contactCta.title}
            </h2>
            <Link
              className="mt-8 inline-block rounded-full bg-accent px-9 py-3 font-display text-2xl leading-none text-bg transition-colors hover:bg-accent-strong"
              href="/contact/"
            >
              {t.contactCta.cta}
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
