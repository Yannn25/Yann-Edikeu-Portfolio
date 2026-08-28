import { getRequestConfig } from 'next-intl/server';
import { cookies, headers } from 'next/headers';
import acceptLanguage from 'accept-language';

acceptLanguage.languages(['fr', 'en']);

const supportedLocales = ['fr', 'en'] as const;
type SupportedLocale = (typeof supportedLocales)[number];

function isSupportedLocale(locale: string | null | undefined): locale is SupportedLocale {
  return supportedLocales.includes(locale as SupportedLocale);
}

export default getRequestConfig(async () => {
  const cookieStore = await cookies();
  const localeCookie = cookieStore.get('NEXT_LOCALE')?.value;

  let locale: SupportedLocale;

  if (isSupportedLocale(localeCookie)) {
    locale = localeCookie;
  } else {
    const headersList = await headers();
    const acceptLang = headersList.get('accept-language');
    const detectedLocale = acceptLanguage.get(acceptLang);
    locale = isSupportedLocale(detectedLocale) ? detectedLocale : 'fr';
  }

  return {
    locale,
    messages: (await import(`../../messages/${locale}.json`)).default
  };
});
