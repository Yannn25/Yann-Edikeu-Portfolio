import { useTranslations } from 'next-intl';
import Image from 'next/image';
import Link from 'next/link';

export function Hero() {
  const t = useTranslations('Home');

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Background illustration */}
      <div className="absolute inset-0 z-0 flex items-center justify-center opacity-40 mix-blend-luminosity">
        <div className="relative w-full h-full max-w-4xl max-h-[80vh]">
          <Image
            src="/images/hero-illustration.jpg"
            alt="Hero illustration"
            fill
            className="object-contain sm:object-cover [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_100%)]"
            priority
          />
        </div>
        <div className="absolute inset-0 bg-background/60" />
      </div>

      <div className="relative z-10 container mx-auto px-6 text-center">
        <h1 className="text-6xl md:text-8xl font-dongle font-bold mb-4 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          Yann Edikeu
        </h1>
        <h2 className="text-3xl md:text-5xl font-caveat mb-6 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-150 fill-mode-both">
          {t('heroRole')}
        </h2>
        <p className="text-lg md:text-2xl font-dongle max-w-2xl mx-auto mb-10 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300 fill-mode-both opacity-80">
          {t('heroIntro')}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-500 fill-mode-both">
          <Link 
            href="/projects" 
            className="px-8 py-3 rounded-full bg-foreground text-background font-dongle text-2xl hover:scale-105 transition-transform"
          >
            {t('heroCtaProjects')}
          </Link>
          <Link 
            href="/contact" 
            className="px-8 py-3 rounded-full border border-foreground font-dongle text-2xl hover:bg-foreground/10 transition-colors"
          >
            {t('heroCtaContact')}
          </Link>
        </div>
      </div>
    </section>
  );
}
