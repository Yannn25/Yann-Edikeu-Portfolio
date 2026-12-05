import Image from "next/image";
import { RemotePreview } from "@/components/projects/RemotePreview";
import type { Project } from "@/data/projects";

export function ProjectThumb({
  project,
  name,
  className = "",
}: {
  project: Project;
  name: string;
  className?: string;
}) {
  if (project.preview) {
    return (
      <Image
        src={project.preview}
        alt=""
        width={576}
        height={360}
        unoptimized={project.preview.endsWith(".svg")}
        className={`h-full w-full object-cover object-top ${className}`}
      />
    );
  }
  if (project.liveUrl) {
    return <RemotePreview slug={project.slug} name={name} className={className} />;
  }
  return null;
}
