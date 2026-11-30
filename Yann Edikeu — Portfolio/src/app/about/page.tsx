import type { Metadata } from "next";
import { CrownLoader } from "@/components/3d/CrownLoader";
import { Reveal } from "@/components/ui/Reveal";
import { getDict, getLang } from "@/i18n/server";
import { messages } from "@/i18n/messages";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  const t = messages[lang];
  return {
    title: t.about.title,
    description: t.about.lead1,
  };
}

export default async function AboutPage() {
  const t = await getDict();

  return (
    <div className="mx-auto max-w-content px-5 py-14 sm:px-8 md:py-20">
      <div className="grid gap-10 md:grid-cols-[1.15fr_1fr] md:items-start">
        <div>
          <h1
            className="font-display font-bold leading-none text-ink"
            style={{ fontSize: "var(--fs-hero)" }}
          >
            {t.about.title}
          </h1>

          <div className="mt-6 flex justify-center md:hidden">
            <CrownLoader className="h-44 w-44" spin={0.1} scrollDriven />
          </div>

          <div className="mt-8 max-w-xl space-y-5">
            <p className="text-ink">{t.about.lead1}</p>
            <p className="text-ink-muted">{t.about.lead2}</p>
            <p className="font-hand text-xl leading-snug text-ink-muted">
              {t.about.personal}
            </p>
          </div>
        </div>
        <div className="hidden justify-center pt-2 md:flex">
          <CrownLoader className="h-72 w-72" spin={0.1} scrollDriven />
        </div>
      </div>

      <div className="rule my-12" role="presentation" />

      <section>
        <h2 className="font-hand text-xl text-accent">
          {t.about.timelineTitle}
        </h2>
        <ol className="relative mt-6 space-y-8">
          <span
            className="absolute bottom-2 left-[5px] top-2 w-px bg-line"
            aria-hidden="true"
          />
          {t.about.timeline.map((item) => (
            <li
              key={`${item.period}-${item.title}`}
              className="relative grid grid-cols-[12px_1fr] gap-5"
            >
              <span
                className="relative z-10 mt-2 h-2.5 w-2.5 rounded-full bg-accent ring-4 ring-bg"
                aria-hidden="true"
              />
              <div>
                <p className="font-hand text-base text-ink-muted">
                  {item.period}
                </p>
                <p className="mt-0.5 font-display text-2xl font-bold leading-none text-ink">
                  {item.title}
                </p>
                <p className="mt-1 text-sm text-ink-muted">{item.place}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <div className="rule my-12" role="presentation" />

      <section>
        <h2 className="font-hand text-xl text-accent">
          {t.about.domainsTitle}
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {t.about.domains.map((domain) => (
            <Reveal key={domain.name}>
              <div className="h-full rounded-lg border border-line bg-surface p-5">
                <h3 className="font-display text-2xl font-bold leading-none text-ink">
                  {domain.name}
                </h3>
                <p className="mt-2 text-sm leading-snug text-ink-muted">
                  {domain.items}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
