import type { Project } from "@/lib/github";
import { ButtonLink } from "./button";
import { Capa } from "./capa";

const data = new Intl.DateTimeFormat("pt-BR", { month: "short", year: "numeric", timeZone: "America/Recife" });
const quando = (iso: string) => data.format(new Date(iso)).replace(".", "").replace(" de ", " ");

/** Card único da lista (celular) e da esteira (computador). */
export function ProjectCard({ project, sizes }: { project: Project; sizes: string }) {
  return (
    <article className="card flex h-full flex-col overflow-hidden rounded-[2rem] bg-surface p-2.5 text-ink">
      <div className="relative aspect-[16/10] overflow-hidden rounded-[1.5rem]">
        <div data-esteira-capa className="absolute inset-0">
          <Capa project={project} sizes={sizes} />
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-2 px-3 pt-4 pb-3">
        <h3 className="font-display text-2xl font-bold">{project.title}</h3>
        <div data-esteira-ficha className="flex flex-1 flex-col gap-3">
          <p className="line-clamp-2 leading-relaxed text-muted">{project.description}</p>
          <p className="text-sm font-medium text-roxo">
            {[project.language, `atualizado em ${quando(project.updatedAt)}`].filter(Boolean).join(", ")}
          </p>
          <div className="mt-auto flex flex-wrap gap-2 pt-1">
            {project.siteUrl && (
              <ButtonLink href={project.siteUrl} target="_blank" rel="noopener noreferrer" size="sm" arrow="out" aria-label={`Abrir site do ${project.title}`}>
                Abrir site
              </ButtonLink>
            )}
            <ButtonLink href={project.repoUrl} target="_blank" rel="noopener noreferrer" size="sm" variant="leve" aria-label={`Código do ${project.title}`}>
              Código
            </ButtonLink>
          </div>
        </div>
      </div>
    </article>
  );
}
