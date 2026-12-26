"use client";

import Image from "next/image";
import { useState } from "react";
import type { Project } from "@/lib/github";
import { Mascote } from "./mascote";

/** Capa do projeto. O mascote pensa enquanto a imagem carrega de verdade e some quando ela chega. */
export function Capa({ project, sizes }: { project: Project; sizes: string }) {
  const [estado, setEstado] = useState<"carregando" | "pronta" | "falhou">("carregando");
  const temImagem = project.image && estado !== "falhou";

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-soft" data-capa={project.image ? estado : "sem"}>
      {(estado !== "pronta" || !project.image) && (
        <Mascote humor={project.image ? "pensando" : "neutro"} className={`w-20 ${project.image && estado === "carregando" ? "m-espera" : ""}`} />
      )}
      {estado === "falhou" && <p className="text-sm text-muted">A prévia não carregou</p>}
      {temImagem && (
        <Image
          src={project.image!}
          alt={`Prévia do projeto ${project.title}`}
          fill
          sizes={sizes}
          onLoad={() => setEstado("pronta")}
          onError={() => setEstado("falhou")}
          className="object-cover"
        />
      )}
    </div>
  );
}
