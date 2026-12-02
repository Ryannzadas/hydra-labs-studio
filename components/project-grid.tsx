"use client";

import { useState } from "react";
import type { Project } from "@/lib/github";
import { ProjectCard } from "./project-card";

const INITIAL_COUNT = 3;

export function ProjectGrid({ projects }: { projects: Project[] }) {
  const [expanded, setExpanded] = useState(false);

  const hasMore = projects.length > INITIAL_COUNT;
  const visible = expanded ? projects : projects.slice(0, INITIAL_COUNT);
  const hiddenCount = projects.length - INITIAL_COUNT;
  const label = expanded ? "Mostrar menos" : `Ver todos os projetos (+${hiddenCount})`;

  return (
    <div
      data-reveal
      className="app-window mt-12 overflow-hidden rounded-2xl shadow-[0_40px_100px_-40px_rgb(139_92_246/0.45)]"
    >
      <div className="flex items-center gap-4 border-b border-line bg-bg/60 px-4 py-3">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-[#ff5f57]/80" />
          <span className="size-2.5 rounded-full bg-[#febc2e]/80" />
          <span className="size-2.5 rounded-full bg-[#28c840]/80" />
        </span>
        <span className="truncate font-mono text-[11px] tracking-[0.12em] text-muted uppercase">
          hydra-labs / projetos
        </span>
        <span className="ml-auto shrink-0 rounded-md border border-line px-2 py-0.5 font-mono text-[11px] text-lilac">
          {hasMore && !expanded
            ? `${INITIAL_COUNT} de ${projects.length} projetos`
            : `${projects.length} ${projects.length === 1 ? "projeto" : "projetos"}`}
        </span>
      </div>

      <div id="grade-projetos" className="grid gap-5 p-4 sm:grid-cols-2 sm:p-6 lg:grid-cols-3">
        {visible.map((p, i) =>
          i < INITIAL_COUNT ? (
            <div key={p.id} data-reveal style={{ "--d": `${150 + (i % 3) * 90}ms` } as React.CSSProperties}>
              <ProjectCard project={p} />
            </div>
          ) : (
            <div
              key={p.id}
              className="rise"
              style={{ animationDelay: `${((i - INITIAL_COUNT) % 3) * 80}ms` }}
            >
              <ProjectCard project={p} />
            </div>
          ),
        )}
      </div>

      {hasMore && (
        <div className="flex justify-center border-t border-line bg-bg/40 px-4 py-4 sm:px-6">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            aria-controls="grade-projetos"
            className="btn btn-outline btn-sm cursor-pointer"
          >
            <span className="btn-label" data-text={label}>
              <span>{label}</span>
            </span>
            <svg
              className={`btn-arrow transition-transform duration-300 ${expanded ? "rotate-180" : ""}`}
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
