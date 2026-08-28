import { useTranslations } from 'next-intl';

export function Manifesto() {
  const t = useTranslations('Home');

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6 max-w-4xl text-center">
        <h2 className="text-4xl md:text-6xl font-dongle font-bold mb-6">
          {t('manifestoTitle')}
        </h2>
        <p className="text-2xl md:text-4xl font-caveat opacity-80 leading-relaxed">
          {t('manifestoText')}
        </p>
      </div>
    </section>
  );
}
