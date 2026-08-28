import { CrownLoader } from "@/components/3d/CrownLoader";
import { getTranslations } from "next-intl/server";

export default async function AboutPage() {
  const t = await getTranslations("About");
  const timeline = [0, 1, 2]; // We have 3 items in the timeline

  return (
    <div className="min-h-screen pt-12 pb-16 px-4 md:px-8 max-w-6xl mx-auto flex flex-col md:flex-row gap-16">
      <div className="flex-1 flex flex-col gap-12">
        <header className="flex flex-col gap-6">
          <h1 className="text-6xl md:text-8xl font-bold font-dongle leading-none">
            {t('title')}
          </h1>
          <p className="text-3xl font-dongle text-primary">
            {t('intro')}
          </p>
          <p className="text-lg leading-relaxed text-foreground/80 max-w-2xl">
            {t('description')}
          </p>
        </header>

        <section className="flex flex-col gap-8 mt-4">
          <h2 className="text-4xl md:text-5xl font-bold font-dongle border-b border-border pb-4">
            {t('timelineTitle')}
          </h2>
          <div className="flex flex-col gap-8 relative border-l-2 border-border ml-3 md:ml-4 pl-8 md:pl-12">
            {timeline.map((idx) => (
              <div key={idx} className="relative">
                {/* Timeline dot */}
                <div className="absolute -left-[41px] md:-left-[57px] top-1.5 w-4 h-4 rounded-full bg-background border-2 border-primary" />
                
                <div className="flex flex-col gap-1">
                  <span className="text-sm font-bold text-primary tracking-wider uppercase font-sans">
                    {t(`timeline.${idx}.date`)}
                  </span>
                  <h3 className="text-3xl font-bold font-dongle mt-1 leading-none">
                    {t(`timeline.${idx}.title`)}
                  </h3>
                  <span className="text-foreground/60 font-medium text-sm mb-2">
                    {t(`timeline.${idx}.subtitle`)}
                  </span>
                  <p className="text-foreground/80">
                    {t(`timeline.${idx}.description`)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="flex-1 md:sticky md:top-24 h-[400px] md:h-[600px] rounded-2xl bg-secondary/5 border border-border overflow-hidden flex items-center justify-center">
        <CrownLoader />
      </div>
    </div>
  );
}
