import { useTranslations } from 'next-intl';
import Link from 'next/link';

export default function NotFound() {
  const t = useTranslations('NotFound');

  return (
    <div className="container mx-auto px-4 py-32 min-h-[70vh] flex flex-col items-center justify-center text-center">
      <h1 className="text-9xl font-dongle text-blue-600 dark:text-blue-400 mb-4">
        404
      </h1>
      <h2 className="text-4xl font-dongle mb-6">
        {t('title')}
      </h2>
      <p className="text-xl text-slate-600 dark:text-slate-300 max-w-md mx-auto mb-10">
        {t('description')}
      </p>
      <Link
        href="/"
        className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-md font-medium transition-colors"
      >
        {t('backHome')}
      </Link>
    </div>
  );
}
