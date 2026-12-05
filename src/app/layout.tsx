import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { I18nProvider } from "@/i18n/I18nProvider";
import { getLang } from "@/i18n/server";
import { messages } from "@/i18n/messages";
import { uiFor } from "@/i18n/ui";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { InitialLoader } from "@/components/layout/InitialLoader";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { ContactDialogProvider } from "@/components/contact/ContactDialog";
import { CrownEasterEggProvider } from "@/components/crown/CrownEasterEgg";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  const meta = messages[lang].meta;

  return {
    metadataBase: new URL(
      process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
    ),
    title: { default: meta.title, template: "%s — Yann Edikeu" },
    description: meta.description,
    openGraph: {
      title: meta.title,
      description: meta.description,
      locale: lang === "fr" ? "fr_FR" : "en_US",
      alternateLocale: lang === "fr" ? "en_US" : "fr_FR",
      type: "website",
      images: ["/images/hero-night-sea.jpg"],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const lang = await getLang();
  const copy = uiFor(lang);

  return (
    <html lang={lang} suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <I18nProvider initialLang={lang}>
            <CrownEasterEggProvider>
              <ContactDialogProvider>
                <a href="#main" className="skip-link">
                  {copy.skip}
                </a>
                <CustomCursor />
                <InitialLoader />
                <Header />
                <main id="main">{children}</main>
                <Footer />
              </ContactDialogProvider>
            </CrownEasterEggProvider>
          </I18nProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
