import { useTranslations } from 'next-intl';
import Link from 'next/link';

export function AboutPreview() {
  const t = useTranslations('Home');

  return (
    <section className="py-24 bg-foreground/5">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl md:text-7xl font-dongle font-bold mb-6">
            {t('aboutPreviewTitle')}
          </h2>
          <p className="text-2xl md:text-4xl font-caveat opacity-80 mb-10 leading-relaxed">
            {t('aboutPreviewText')}
          </p>
          <Link 
            href="/about" 
            className="inline-block px-10 py-4 rounded-full border border-foreground font-dongle text-3xl hover:bg-foreground hover:text-background transition-colors"
          >
            {t('aboutPreviewButton')}
          </Link>
        </div>
      </div>
    </section>
  );
}
