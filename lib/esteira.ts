/**
 * Matemática da esteira de projetos (seção #projetos).
 * Funções puras: o componente lê a rolagem e aplica o resultado nos elementos.
 * Base: ScrollTide, padrões "engine" e "reel" (esteira do SELENE).
 */

export const MAX_PROJETOS = 8;
export const SVH_POR_PROJETO = 85;
/** Janela do progresso do palco em que a esteira anda. */
const INICIO = 0.04;
const FIM = 0.96;

export const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** Onde v fica entre a e b, de 0 a 1. */
export const range = (v: number, a: number, b: number) => clamp((v - a) / (b - a));
/** Progresso 0–1 do palco transformado no avanço 0–1 da esteira. */
export const avancoDaEsteira = (p: number) => range(p, INICIO, FIM);

/** Altura do palco em svh: cerca de 85svh de rolagem por projeto, mais a entrada. */
export function alturaPalcoSvh(n: number): number {
  return Math.max(100, n * SVH_POR_PROJETO + 60);
}

/** Os 8 projetos mais recentes; `sobra` é quantos ficaram de fora. */
export function escolherProjetos<T extends { updatedAt: string }>(lista: T[]): { visiveis: T[]; sobra: number } {
  const ordenados = [...lista].sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt));
  const visiveis = ordenados.slice(0, MAX_PROJETOS);
  return { visiveis, sobra: lista.length - visiveis.length };
}

/** Estilo de um card pela distância do seu centro à linha de foco, em larguras de tela. */
export function estiloDoCard(off: number): { opacidade: number; escala: number; deslize: number } {
  const a = clamp(Math.abs(off) * 1.6);
  return { opacidade: 1 - a * 0.55, escala: 1 - a * 0.07, deslize: off * -60 };
}

export function indiceMaisPerto(offs: number[]): number {
  let melhor = 0;
  offs.forEach((o, i) => {
    if (Math.abs(o) < Math.abs(offs[melhor])) melhor = i;
  });
  return melhor;
}

/** Progresso do palco que põe o card i na linha de foco (inverso de avancoDaEsteira). */
export function progressoDoCard(i: number, n: number): number {
  if (n <= 1) return 0.5;
  return INICIO + (i / (n - 1)) * (FIM - INICIO);
}
