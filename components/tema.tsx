"use client";

/** Aplica o tema antes da primeira pintura: escolha salva ou, sem ela, o do sistema. */
export const scriptTema = `(function(){try{var t=localStorage.getItem("tema");if(t!=="claro"&&t!=="escuro")t=matchMedia("(prefers-color-scheme: dark)").matches?"escuro":"claro";document.documentElement.dataset.tema=t;var c=t==="escuro"?"#120d1c":"#f8f6ff";document.querySelectorAll("meta[name=theme-color]").forEach(function(m){m.content=c})}catch(e){}})()`;

/** Dois olhinhos: abertos no tema claro, fechados no escuro. O estado vive no <html>. */
export function BotaoTema() {
  const trocar = () => {
    const html = document.documentElement;
    const novo = html.dataset.tema === "escuro" ? "claro" : "escuro";
    html.dataset.tema = novo;
    // A barra do navegador no celular acompanha a escolha.
    document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((m) => {
      m.content = novo === "escuro" ? "#120d1c" : "#f8f6ff";
    });
    try {
      localStorage.setItem("tema", novo);
    } catch {
      // Sem armazenamento: vale só para esta visita.
    }
  };
  return (
    <button type="button" onClick={trocar} className="botao-tema foco" aria-label="Trocar entre tema claro e escuro">
      <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
        <rect className="tema-olho" x="5" y="7" width="4.6" height="9" rx="2.3" />
        <rect className="tema-olho" x="14.4" y="7" width="4.6" height="9" rx="2.3" />
        <path className="tema-sono" d="M3.8 11.5c1 2.4 6 2.4 7 0M13.2 11.5c1 2.4 6 2.4 7 0" />
      </svg>
    </button>
  );
}
