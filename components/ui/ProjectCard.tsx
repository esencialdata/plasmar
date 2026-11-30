import type { Project } from "@/content/projects";
import { VideoLoop } from "@/components/ui/VideoLoop";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[9/16] w-full overflow-hidden bg-[#191816]">
        <VideoLoop
          src={project.video}
          poster={project.poster}
          alt={`${project.client} — ${project.sector}`}
          mode="viewport"
          fallbackLabel={project.client}
          accentColor={project.accent}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="h-full w-full"
          mediaClassName="brightness-[0.9] transition-[filter,transform] duration-500 ease-out group-hover:scale-[1.015] group-hover:brightness-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
          style={{ backgroundColor: project.accent ?? "var(--color-accent)" }}
        />
      </div>

      <div className="pt-4 sm:pt-5">
        <h3 className="text-xl leading-tight font-semibold tracking-[-0.025em] text-ink transition-transform duration-300 ease-out group-hover:-translate-y-1 sm:text-2xl motion-reduce:transition-none">
          {project.client}
        </h3>

        <p className="mt-1 text-sm leading-snug text-ink-muted">
          {project.sector}
        </p>

        <ul
          aria-label={`Disciplinas de ${project.client}`}
          className="mt-2.5 flex flex-wrap items-center gap-y-1 text-xs text-ink-muted/85"
        >
          {project.disciplines.map((discipline, idx) => (
            <li key={discipline} className="inline-flex items-center">
              {idx > 0 ? (
                <span aria-hidden="true" className="mx-1.5 text-ink-muted/45">
                  ·
                </span>
              ) : null}
              <span>{discipline}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
