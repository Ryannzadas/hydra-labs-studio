"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import type { Project } from "@/lib/github";
import {
  alturaPalcoSvh,
  avancoDaEsteira,
  clamp,
  estiloDoCard,
  indiceMaisPerto,
  lerp,
  progressoDoCard,
} from "@/lib/esteira";
import { Mascote } from "./mascote";
import { ProjectCard } from "./project-card";

/**
 * Esteira da bancada: no computador, a seção trava na tela e os projetos passam de lado
 * conforme a rolagem (padrão "reel" do ScrollTide, esteira do SELENE). No celular, lista normal.
 * Um só loop requestAnimationFrame, ligado só com a seção na tela, escrevendo estilos direto nos
 * elementos; nada de estado React por quadro.
 */

/** Linha de foco, em fração da largura da tela (à direita do centro, como no SELENE). */
const FOCO = 0.62;
/** O navegador rola até a âncora com o HTML do servidor (lista curta); a esteira cresce depois. */
let ancoraCorrigida = false;

type Props = {
  projects: Project[];
  /** Quantos projetos ficaram fora da esteira (mais de 8). */
  sobra: number;
  /** Título da seção, renderizado no servidor. */
  cabecalho: React.ReactNode;
  githubUrl: string;
};

const LARGO = "(min-width: 768px)";
function assinarLargura(avisar: () => void) {
  const mq = window.matchMedia(LARGO);
  mq.addEventListener("change", avisar);
  return () => mq.removeEventListener("change", avisar);
}
const telaLarga = () => window.matchMedia(LARGO).matches;

export function ProjectReel(props: Props) {
  // No servidor e no 1º render: lista (false); depois segue o tamanho da tela.
  const largo = useSyncExternalStore(assinarLargura, telaLarga, () => false);

  return largo ? <Esteira {...props} /> : <Lista {...props} />;
}

function Lista({ projects, sobra, cabecalho, githubUrl }: Props) {
  return (
    <section id="projetos" className="no-roxo anoitece">
      <div className="mx-auto max-w-6xl px-4 pt-14 pb-28 sm:px-6">
        {cabecalho}
        <ul className="mt-12 grid gap-5 sm:grid-cols-2">
          {projects.map((p) => (
            <li key={p.id}>
              <ProjectCard project={p} sizes="(min-width: 640px) 50vw, 100vw" />
            </li>
          ))}
        </ul>
        {sobra > 0 && <VerTodos githubUrl={githubUrl} sobra={sobra} className="mt-8" />}
      </div>
    </section>
  );
}

function Esteira({ projects, sobra, cabecalho, githubUrl }: Props) {
  const n = projects.length;
  const secao = useRef<HTMLElement>(null);
  const trilha = useRef<HTMLOListElement>(null);
  const contador = useRef<HTMLSpanElement>(null);
  const marcador = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sec = secao.current;
    const ol = trilha.current;
    if (!sec || !ol) return;
    const cards = [...ol.querySelectorAll<HTMLLIElement>("[data-esteira-card]")];
    const capas = cards.map((c) => c.querySelector<HTMLElement>("[data-esteira-capa]"));
    const fichas = cards.map((c) => c.querySelector<HTMLElement>("[data-esteira-ficha]"));
    const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Centros dos cards na trilha (posição de layout, que não muda com o transform).
    let centros: number[] = [];
    const medir = () => {
      centros = cards.map((c) => c.offsetLeft + c.offsetWidth / 2);
    };
    medir();

    const progresso = () => {
      const r = sec.getBoundingClientRect();
      return clamp(-r.top / Math.max(1, r.height - window.innerHeight));
    };

    let k = avancoDaEsteira(progresso());
    let ultimoK = -1;
    let atual = -1;
    const corredor = marcador.current?.querySelector<SVGElement>("[data-mascote]");
    let raf = 0;
    let visivel = false;

    const desenhar = () => {
      raf = 0;
      const alvo = avancoDaEsteira(progresso());
      k = reduzido ? alvo : lerp(k, alvo, 0.14);
      if (Math.abs(k - alvo) < 0.0005) k = alvo;
      // O mini mascote olha para onde a esteira está indo e comemora no último projeto.
      if (corredor) {
        if (!reduzido) corredor.style.setProperty("--ox", clamp((alvo - k) * 14, -1, 1).toFixed(3));
        const humor = k > 0.985 ? "feliz" : "neutro";
        if (corredor.dataset.humor !== humor) corredor.dataset.humor = humor;
      }

      if (k !== ultimoK) {
        ultimoK = k;
        const vw = window.innerWidth;
        const focoX = vw * FOCO;
        const c0 = centros[0] ?? 0;
        const cN = centros[n - 1] ?? c0;
        const x = focoX - (c0 + k * (cN - c0));
        ol.style.transform = `translate3d(${x}px, 0, 0)`;

        const offs = centros.map((c) => (c + x - focoX) / vw);
        offs.forEach((off, i) => {
          const s = estiloDoCard(off);
          cards[i].style.opacity = String(s.opacidade);
          cards[i].style.transform = `scale(${s.escala})`;
          const capa = capas[i];
          if (capa) capa.style.transform = reduzido ? "" : `translate3d(${s.deslize}px, 0, 0) scale(1.15)`;
          const ficha = fichas[i];
          if (ficha) {
            const o = clamp(1 - Math.abs(off) * 2.5);
            ficha.style.opacity = String(o);
            ficha.style.pointerEvents = o < 0.3 ? "none" : "";
          }
        });

        const perto = indiceMaisPerto(offs);
        if (perto !== atual) {
          atual = perto;
          if (contador.current) contador.current.textContent = String(perto + 1).padStart(2, "0");
          cards.forEach((c, i) => (c.dataset.foco = i === perto ? "1" : "0"));
        }
        if (marcador.current) marcador.current.style.transform = `translate3d(${k * 100}%, 0, 0)`;
      }

      // Continua enquanto a seção estiver na tela ou a suavização não tiver chegado.
      if (visivel || k !== alvo) pedir();
    };
    const pedir = () => {
      if (!raf) raf = requestAnimationFrame(desenhar);
    };

    const ro = new ResizeObserver(() => {
      medir();
      ultimoK = -1;
      pedir();
    });
    ro.observe(ol);

    const io = new IntersectionObserver(([e]) => {
      visivel = e.isIntersecting;
      if (visivel) pedir();
    });
    io.observe(sec);
    pedir();

    // Link direto pra uma seção abaixo (ex.: /#sobre): rola de novo até ela, uma vez só.
    if (!ancoraCorrigida) {
      ancoraCorrigida = true;
      const id = decodeURIComponent(window.location.hash.slice(1));
      const el = id ? document.getElementById(id) : null;
      if (el && sec.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING) {
        // Um quadro depois, com a altura da esteira já aplicada; desconta o cabeçalho fixo.
        requestAnimationFrame(() => {
          const folga = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
          const topo = el.getBoundingClientRect().top + window.scrollY - folga;
          window.scrollTo({ top: topo, behavior: "instant" });
        });
      }
    }

    // Teclado: foco por Tab num card rola a página até ele ficar na linha de foco.
    // Clique e foco devolvido pela janela não rolam (sem Tab logo antes).
    let ultimoTab = -Infinity;
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === "Tab") ultimoTab = performance.now();
    };
    document.addEventListener("keydown", aoTeclar);
    const aoFocar = (e: FocusEvent) => {
      if (performance.now() - ultimoTab > 500) return;
      const li = (e.target as HTMLElement).closest<HTMLLIElement>("[data-esteira-card]");
      if (!li) return;
      const i = cards.indexOf(li);
      requestAnimationFrame(() => {
        const r = sec.getBoundingClientRect();
        const topo = r.top + window.scrollY;
        const destino = topo + progressoDoCard(i, n) * (r.height - window.innerHeight);
        window.scrollTo({ top: destino, behavior: "instant" });
        k = avancoDaEsteira(progressoDoCard(i, n));
        ultimoK = -1;
        pedir();
      });
    };
    ol.addEventListener("focusin", aoFocar);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      ol.removeEventListener("focusin", aoFocar);
      document.removeEventListener("keydown", aoTeclar);
    };
  }, [n]);

  return (
    <section id="projetos" ref={secao} className="no-roxo anoitece relative" style={{ height: `${alturaPalcoSvh(n)}svh` }}>
      <div data-esteira-palco className="sticky top-0 h-[100svh] overflow-clip">
        <div className="esteira-intro relative z-10 flex h-full w-[max(17rem,34vw)] flex-col justify-center pt-16 pr-10 pl-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))]">
          {cabecalho}
          <div className="mt-12 w-full max-w-[17rem]" aria-hidden="true">
            <div className="relative h-12 pr-12">
              <div ref={marcador} className="h-full w-full will-change-transform">
                <Mascote tom="claro" mini className="w-12" />
              </div>
            </div>
            <div className="mt-2 h-1.5 rounded-full bg-white/25" />
            <p className="mt-4 font-display text-lg font-semibold">
              <span ref={contador} data-esteira-contador>
                01
              </span>{" "}
              de {String(n).padStart(2, "0")}
            </p>
          </div>
          {sobra > 0 && <VerTodos githubUrl={githubUrl} sobra={sobra} className="mt-8" />}
        </div>
        <div className="absolute inset-x-0 top-[calc(50%+2rem)] -translate-y-1/2">
          <ol ref={trilha} className="flex w-max items-start gap-6 will-change-transform" aria-label="Projetos">
            {projects.map((p) => (
              <li
                key={p.id}
                data-esteira-card
                className="w-[clamp(18rem,30vw,26rem)] shrink-0 origin-bottom will-change-transform"
              >
                <ProjectCard project={p} sizes="(min-width: 768px) 30vw, 100vw" />
              </li>
            ))}
          </ol>
        </div>

      </div>
    </section>
  );
}

function VerTodos({ githubUrl, sobra, className = "" }: { githubUrl: string; sobra: number; className?: string }) {
  return (
    <a
      href={githubUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-block foco rounded-md font-medium underline decoration-white/50 underline-offset-4 hover:decoration-white ${className}`}
    >
      Ver todos no GitHub (+{sobra})
    </a>
  );
}
