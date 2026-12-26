"use client";

import { useEffect } from "react";

/**
 * Dá vida aos mascotes e às seções, num lugar só e sem bibliotecas:
 * - [data-mascote][data-segue] olha para o cursor;
 * - todo mascote visível pisca de vez em quando, em intervalo sorteado;
 * - [data-reage="nome:humor"] muda a expressão daquele mascote no hover, no foco e no toque;
 * - [data-cutuca="nome"] faz o mascote pular e rir;
 * - [data-reveal] aparece ao rolar; vídeos marcados tocam uma vez quando entram na tela.
 * Com movimento reduzido, só as expressões trocam (sem piscar, seguir ou pular).
 */
const limitar = (v: number) => Math.max(-1, Math.min(1, v));

export function Vida() {
  useEffect(() => {
    const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)");
    const todos = (nome: string) =>
      document.querySelectorAll<SVGElement>(`[data-mascote="${CSS.escape(nome)}"]`);
    const visiveis = new Set<SVGElement>();
    const prazos = new Set<number>();
    const depois = (f: () => void, ms: number) => {
      const id = window.setTimeout(() => {
        prazos.delete(id);
        f();
      }, ms);
      prazos.add(id);
    };

    const olho = new IntersectionObserver((itens) => {
      for (const i of itens) {
        if (i.isIntersecting) visiveis.add(i.target as SVGElement);
        else visiveis.delete(i.target as SVGElement);
      }
    });
    document.querySelectorAll<SVGElement>("[data-mascote]:not([data-mascote=''])").forEach((m) => olho.observe(m));

    // Olhar: um só quadro por movimento do mouse.
    let quadro = 0;
    let px = 0;
    let py = 0;
    const olhar = () => {
      quadro = 0;
      for (const m of visiveis) {
        if (!m.hasAttribute("data-segue")) continue;
        const r = m.getBoundingClientRect();
        const alcance = Math.max(260, r.width);
        m.style.setProperty("--ox", limitar((px - (r.left + r.width / 2)) / alcance).toFixed(3));
        m.style.setProperty("--oy", limitar((py - (r.top + r.height * 0.62)) / alcance).toFixed(3));
      }
    };
    const aoMover = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || reduzido.matches) return;
      px = e.clientX;
      py = e.clientY;
      if (!quadro) quadro = requestAnimationFrame(olhar);
    };

    // Piscar: intervalo sorteado, para nunca parecer um vídeo em loop.
    const piscar = () => {
      const lista = [...visiveis];
      const m = lista[Math.floor(Math.random() * lista.length)];
      if (m && !reduzido.matches && !document.hidden) {
        m.classList.add("m-piscando");
        depois(() => m.classList.remove("m-piscando"), 130);
      }
      depois(piscar, 2200 + Math.random() * 3800);
    };
    depois(piscar, 1800);

    const reagir = (alvo: Element, ligar: boolean) => {
      const [nome, humor] = (alvo.getAttribute("data-reage") ?? "").split(":");
      todos(nome).forEach((m) => {
        m.dataset.humor = ligar ? humor : m.dataset.base;
      });
    };
    const daReacao = (e: Event) => (e.target as Element | null)?.closest?.("[data-reage]") ?? null;
    const entrar = (e: Event) => {
      const alvo = daReacao(e);
      if (alvo) reagir(alvo, true);
    };
    const sair = (e: PointerEvent | FocusEvent) => {
      const alvo = daReacao(e);
      if (alvo && !alvo.contains(e.relatedTarget as Node | null)) reagir(alvo, false);
    };

    const rindo = new WeakMap<SVGElement, number>();
    const cutucar = (e: MouseEvent) => {
      const alvo = (e.target as Element | null)?.closest?.("[data-cutuca]");
      if (!alvo) return;
      todos(alvo.getAttribute("data-cutuca") ?? "").forEach((m) => {
        const vez = (rindo.get(m) ?? 0) + 1;
        rindo.set(m, vez);
        m.dataset.humor = "feliz";
        m.classList.remove("m-pulo");
        void m.getBoundingClientRect();
        m.classList.add("m-pulo");
        depois(() => {
          if (rindo.get(m) !== vez) return;
          m.classList.remove("m-pulo");
          m.dataset.humor = m.dataset.base;
        }, 1400);
      });
    };

    const revelar = new IntersectionObserver(
      (itens) => {
        for (const i of itens) {
          if (!i.isIntersecting) continue;
          i.target.classList.remove("a-revelar");
          revelar.unobserve(i.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    // Tudo nasce visível: só esconde o que ainda está abaixo da tela, e só com o script rodando.
    document.querySelectorAll("[data-reveal]").forEach((el) => {
      if (reduzido.matches || el.getBoundingClientRect().top < window.innerHeight) return;
      el.classList.add("a-revelar");
      revelar.observe(el);
    });

    const tocar = new IntersectionObserver(
      (itens) => {
        for (const i of itens) {
          if (!i.isIntersecting) continue;
          (i.target as HTMLVideoElement).play().catch(() => {});
          tocar.unobserve(i.target);
        }
      },
      { threshold: 0.5 },
    );
    if (!reduzido.matches) document.querySelectorAll("video[data-play-on-view]").forEach((v) => tocar.observe(v));

    window.addEventListener("pointermove", aoMover, { passive: true });
    document.addEventListener("pointerover", entrar);
    document.addEventListener("pointerout", sair);
    document.addEventListener("focusin", entrar);
    document.addEventListener("focusout", sair);
    document.addEventListener("click", cutucar);
    return () => {
      cancelAnimationFrame(quadro);
      prazos.forEach((id) => clearTimeout(id));
      olho.disconnect();
      revelar.disconnect();
      tocar.disconnect();
      window.removeEventListener("pointermove", aoMover);
      document.removeEventListener("pointerover", entrar);
      document.removeEventListener("pointerout", sair);
      document.removeEventListener("focusin", entrar);
      document.removeEventListener("focusout", sair);
      document.removeEventListener("click", cutucar);
    };
  }, []);

  return null;
}
