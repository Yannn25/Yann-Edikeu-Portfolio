import type { Metadata } from "next";
import { ProjectsExplorer } from "@/components/projects/ProjectsExplorer";
import { getLang } from "@/i18n/server";
import { messages } from "@/i18n/messages";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return {
    title: messages[lang].projectsPage.title,
    description: messages[lang].projectsPage.lead,
  };
}

export default function ProjectsPage() {
  return <ProjectsExplorer />;
}
