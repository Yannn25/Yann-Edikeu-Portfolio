import { useTranslations } from 'next-intl';
import Link from 'next/link';

export function ArchiveCTA() {
  const t = useTranslations('Home');

  return (
    <section className="py-32 bg-background border-t border-foreground/10 text-center">
      <div className="container mx-auto px-6">
        <h2 className="text-5xl md:text-7xl font-dongle font-bold mb-4">
          {t('archiveCtaTitle')}
        </h2>
        <p className="text-3xl font-caveat opacity-80 mb-8 max-w-2xl mx-auto">
          {t('archiveCtaText')}
        </p>
        <Link 
          href="/projects" 
          className="inline-block px-10 py-4 rounded-full bg-foreground text-background font-dongle text-3xl hover:scale-105 transition-transform"
        >
          {t('archiveCtaButton')}
        </Link>
      </div>
    </section>
  );
}
