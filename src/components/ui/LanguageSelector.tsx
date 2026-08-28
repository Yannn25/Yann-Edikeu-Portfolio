"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";

export function LanguageSelector() {
  const locale = useLocale();
  const router = useRouter();
  const t = useTranslations("Toggle");
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="w-10 h-10" />;
  }

  const toggleLanguage = () => {
    const newLocale = locale === "fr" ? "en" : "fr";
    document.cookie = `NEXT_LOCALE=${newLocale}; path=/; max-age=31536000; SameSite=Lax`;
    router.refresh();
  };

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      className="p-2 rounded-md font-bold hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
      aria-label={t(locale === "fr" ? "switchToEnglish" : "switchToFrench")}
    >
      {t("language")}
    </button>
  );
}
