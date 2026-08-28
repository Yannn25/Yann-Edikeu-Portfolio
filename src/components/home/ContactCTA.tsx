import { useTranslations } from 'next-intl';
import Link from 'next/link';

export function ContactCTA() {
  const t = useTranslations('Home');

  return (
    <section className="py-32 bg-background text-center">
      <div className="container mx-auto px-6">
        <h2 className="text-6xl md:text-8xl font-dongle font-bold mb-4">
          {t('contactCtaTitle')}
        </h2>
        <p className="text-3xl font-caveat opacity-80 mb-10 max-w-2xl mx-auto">
          {t('contactCtaText')}
        </p>
        <Link 
          href="/contact" 
          className="inline-block px-12 py-5 rounded-full bg-foreground text-background font-dongle text-4xl hover:scale-105 transition-transform"
        >
          {t('contactCtaButton')}
        </Link>
      </div>
    </section>
  );
}
