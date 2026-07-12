import { ArrowUpRight, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Progress } from "@/components/ui/progress";
import type { ImpactProject } from "@/types/domain";

export function ProjectCard({
  project,
  priority = false
}: {
  project: ImpactProject;
  priority?: boolean;
}) {
  return (
    <article className="group relative overflow-hidden border-y bg-card sm:rounded-lg sm:border sm:shadow-soft">
      <div className="relative aspect-[16/9] overflow-hidden">
        <Image
          src={project.coverUrl}
          alt=""
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute bottom-3 left-3 flex gap-1.5">
          {project.sdgs.map((sdg) => (
            <span
              key={sdg}
              className="grid size-7 place-items-center rounded-sm bg-white text-xs font-bold text-slate-900 shadow"
            >
              {sdg}
            </span>
          ))}
        </div>
      </div>
      <div className="p-5">
        <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <MapPin className="size-3.5 text-primary" />
          {project.district}
        </p>
        <h3 className="mt-3 text-lg font-semibold leading-snug">
          <Link
            href={`/projetos/${project.id}`}
            className="before:absolute before:inset-0"
          >
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted-foreground">
          {project.summary}
        </p>
        <div className="relative mt-5">
          <div className="mb-2 flex items-center justify-between text-xs">
            <span className="font-medium">Progresso</span>
            <span className="font-bold text-primary">{project.progress}%</span>
          </div>
          <Progress value={project.progress} />
        </div>
        <div className="relative mt-4 flex items-center justify-between border-t pt-4 text-xs text-muted-foreground">
          <span>{project.organizationName}</span>
          <ArrowUpRight className="size-4 text-primary" />
        </div>
      </div>
    </article>
  );
}
