"use client";

import { useEffect, useRef, useState } from "react";
import { Mascote, type Humor } from "./mascote";

type Estado = "parado" | "copiado" | "falhou";
const HUMOR: Record<Estado, Humor> = { parado: "neutro", copiado: "piscadela", falhou: "pensando" };

/** O mascote do botão pisca quando o código foi mesmo copiado e estranha quando o navegador recusa. */
export function CopyButton({ text, para }: { text: string; para: string }) {
  const [estado, setEstado] = useState<Estado>("parado");
  const prazo = useRef<number>(undefined);
  useEffect(() => () => window.clearTimeout(prazo.current), []);

  async function copiar() {
    let novo: Estado = "copiado";
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      novo = "falhou";
    }
    setEstado(novo);
    window.clearTimeout(prazo.current);
    prazo.current = window.setTimeout(() => setEstado("parado"), 2400);
  }

  return (
    <>
      <button
        type="button"
        onClick={copiar}
        className="btn btn-leve btn-sm foco"
        aria-label={`Copiar código do selo ${para}`}
      >
        <Mascote humor={HUMOR[estado]} mini className="w-7" />
        {estado === "parado" ? "Copiar código" : estado === "copiado" ? "Copiado!" : "Copie à mão"}
      </button>
      <span role="status" className="sr-only">
        {estado === "copiado" && "Código copiado."}
        {estado === "falhou" && "O navegador não deixou copiar. Selecione o código e copie à mão."}
      </span>
    </>
  );
}
