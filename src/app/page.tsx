import { Hero } from "@/components/home/Hero";
import { Manifesto } from "@/components/home/Manifesto";
import { SelectedProjects } from "@/components/home/SelectedProjects";
import { ArchiveCTA } from "@/components/home/ArchiveCTA";
import { AboutPreview } from "@/components/home/AboutPreview";
import { ContactCTA } from "@/components/home/ContactCTA";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <Manifesto />
      <SelectedProjects />
      <ArchiveCTA />
      <AboutPreview />
      <ContactCTA />
    </div>
  );
}
