import type { Metadata } from "next";
import { AboutContent } from "@/app/about/AboutContent";
import { getLang } from "@/i18n/server";
import { messages } from "@/i18n/messages";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  const t = messages[lang];
  return {
    title: t.about.title,
    description: t.about.lead1,
  };
}

export default async function AboutPage() {
  return <AboutContent />;
}
