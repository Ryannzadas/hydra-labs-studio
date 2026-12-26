/**
 * Mascote da Hydra Labs em SVG, traçado a partir da prancha original (medidas em 200 × 186).
 * É só marcação: as expressões trocam pelo atributo data-humor (globals.css) e a vida
 * (piscar, olhar para o cursor, reagir) vem de components/vida.tsx.
 */
export type Humor = "neutro" | "pensando" | "piscadela" | "feliz";

export const CORPO =
  "M100 0C112 0 118.5 9 123 20C127 32 131 43.5 140 43.5C150 43.5 162 29 179 29C192 29 200 39 200 50C200 66 188.8 77 188.8 94C188.8 106 194 114 194 127C194 163 152 185.5 100 185.5C48 185.5 6 163 6 127C6 114 11.2 106 11.2 94C11.2 77 0 66 0 50C0 39 8 29 21 29C38 29 50 43.5 60 43.5C69 43.5 73 32 77 20C81.5 9 88 0 100 0Z";

type Props = {
  humor?: Humor;
  /** "claro" é a versão negativa, para usar em cima do roxo. */
  tom?: "roxo" | "claro";
  /** Os olhos acompanham o cursor. */
  segue?: boolean;
  /** Nome usado por data-reage="nome:humor" em qualquer elemento da página. */
  nome?: string;
  /** Rosto maior, para tamanhos pequenos (menos de 48 px). */
  mini?: boolean;
  className?: string;
};

export function Mascote({ humor = "neutro", tom = "roxo", segue, nome, mini, className = "" }: Props) {
  return (
    <svg
      viewBox="0 0 200 186"
      aria-hidden="true"
      className={`mascote ${mini ? "m-mini" : ""} ${className}`}
      data-mascote={nome ?? ""}
      data-base={humor}
      data-humor={humor}
      data-tom={tom}
      data-segue={segue ? "" : undefined}
    >
      <g className="m-tudo">
        <path className="m-corpo" d={CORPO} />
        <g className="m-rosto">
          <g className="m-olhos">
            <rect className="m-olho m-olho-e" x="51" y="100.7" width="17" height="28.7" rx="8.5" />
            <rect className="m-olho m-olho-d" x="132" y="100.7" width="17" height="28.7" rx="8.5" />
          </g>
          <g className="m-traco">
            <path className="m-arco m-arco-e" d="M47 116C50 102.5 71 102.5 74 116" />
            <path className="m-arco m-arco-d" d="M126 116C129 102.5 150 102.5 153 116" />
            <path className="m-sobrancelha" d="M47 97.5C55 94.5 66 95 74 99" />
            <path className="m-sobrancelha" d="M126 84C132 75.5 144 75.5 152 83" />
            <path className="m-boca m-boca-neutro" d="M86 138C91 145.5 109 145.5 114 138" />
            <path className="m-boca m-boca-pensando" d="M94 149C98 140 110 137 121 142" />
            <path className="m-boca m-boca-piscadela" d="M88 143C100 149 116 146 123 135" />
          </g>
          <path
            className="m-boca m-boca-feliz"
            d="M86 131.5C82.5 131.5 81.5 134 82 137C84 147 91 152.5 100 152.5S116 147 118 137C118.5 134 117.5 131.5 114 131.5C106 134.5 94 134.5 86 131.5Z"
          />
        </g>
      </g>
    </svg>
  );
}
