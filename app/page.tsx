import { ButtonLink } from "@/components/button";
import { CopyButton } from "@/components/copy-button";
import { Logo } from "@/components/logo";
import { Mascote, type Humor } from "@/components/mascote";
import { ProjectReel } from "@/components/project-reel";
import { BotaoTema } from "@/components/tema";
import { escolherProjetos } from "@/lib/esteira";
import { getProjects, githubProfileUrl } from "@/lib/github";
import { site, siteUrl } from "@/lib/site";

const nav = [
  { href: "#projetos", label: "Projetos" },
  { href: "#sobre", label: "Sobre" },
  { href: "#selo", label: "Selo" },
];

const externo = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Projects />
        <div className="relative z-10 -mt-12 rounded-t-[3rem] bg-bg">
          <About />
          <Badge />
        </div>
      </main>
      <Footer />
    </>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-20 bg-bg">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <a href="#topo" className="foco rounded-full pr-2" aria-label="Hydra Labs, voltar ao topo" data-reage="logo:piscadela">
          <Logo />
        </a>
        <nav aria-label="Seções" className="flex items-center gap-1">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="nav-link foco hidden sm:block">
              {item.label}
            </a>
          ))}
          <a href={githubProfileUrl} {...externo} className="nav-link foco hidden min-[420px]:block">
            GitHub
          </a>
          <BotaoTema />
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="topo" className="relative overflow-hidden">
      <div className="mx-auto flex min-h-[calc(100svh-4.5rem)] max-w-5xl flex-col items-center px-4 pt-8 text-center sm:px-6 lg:pt-[5.5svh]">
        <h1 className="font-display text-[2.6rem] leading-[1.02] font-bold tracking-[-0.02em] text-balance sm:text-[clamp(2.6rem,8.2svh,3.75rem)] lg:text-[clamp(3.5rem,8.2svh,4.75rem)]">
          Produtos web feitos com cuidado, do primeiro pixel ao deploy.
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted text-pretty">
          Hydra Labs é onde eu publico o que construo: sites, ferramentas e experimentos. Tudo rápido, acessível e
          pensado nos detalhes.
        </p>
        <div className="mt-7 mb-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href="#projetos" arrow="down" data-reage="heroi:feliz">
            Ver projetos
          </ButtonLink>
          <ButtonLink href={site.portfolio} {...externo} variant="leve" arrow="out" data-reage="heroi:piscadela">
            Quem está por trás
          </ButtonLink>
        </div>

        {/* O mascote sai do mesmo roxo que vira o chão da seção de projetos. */}
        <div className="chao mt-auto w-full">
          <button type="button" data-cutuca="heroi" className="cutucar foco" aria-label="Cutucar o mascote">
            <Mascote nome="heroi" segue className="w-full" />
          </button>
        </div>
      </div>
    </section>
  );
}

async function Projects() {
  const result = await getProjects();
  const cabecalho = (
    <SectionTitle
      title="O que já saiu do laboratório"
      text="Atualizado sozinho a partir do GitHub: cada repositório marcado com o tópico hydra-labs aparece aqui."
    />
  );

  if (result.status === "ok" && result.projects.length > 0) {
    const { visiveis, sobra } = escolherProjetos(result.projects);
    return <ProjectReel projects={visiveis} sobra={sobra} cabecalho={cabecalho} githubUrl={githubProfileUrl} />;
  }

  const erro = result.status === "error";
  return (
    <section id="projetos" className="no-roxo">
      <div className="mx-auto max-w-6xl px-4 pt-14 pb-32 sm:px-6">
        {cabecalho}
        <div className="mt-12 flex flex-col items-center gap-5 rounded-[2rem] bg-surface p-10 text-center text-ink">
          <Mascote humor={erro ? "pensando" : "neutro"} className="w-24" />
          <p className="max-w-md text-muted">
            {erro
              ? "Não deu pra carregar os projetos do GitHub agora."
              : "Os primeiros projetos estão a caminho."}
          </p>
          <ButtonLink href={githubProfileUrl} {...externo} size="sm" arrow="out">
            Ver no GitHub
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

const principles: { title: string; text: string; humor: Humor }[] = [
  {
    title: "Rápido",
    text: "Página leve, imagem no tamanho certo e nada carregado à toa. Desempenho é parte do design.",
    humor: "feliz",
  },
  {
    title: "Acessível",
    text: "Contraste, teclado e leitor de tela funcionando desde o começo, não no fim.",
    humor: "piscadela",
  },
  {
    title: "Detalhista",
    text: "Animação com propósito, texto claro e nenhum pixel fora do lugar.",
    humor: "pensando",
  },
];

function About() {
  return (
    <section id="sobre">
      <div className="mx-auto grid max-w-6xl gap-14 px-4 pt-24 pb-20 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:pt-32">
        <div data-reveal>
          <SectionTitle title="Por que Hydra?" />
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted">
            <p>
              Hydra é o nick que eu uso nos jogos há anos. Quando comecei a publicar meus próprios projetos, fazia
              sentido assinar com o mesmo nome: é o jeito de dizer que aquilo é meu.
            </p>
            <p>
              Eu sou {site.owner}, estudante de Sistemas de Informação e desenvolvedor web.{" "}
              <a href={site.portfolio} {...externo} className="link foco">
                Meu portfólio
              </a>{" "}
              conta a minha trajetória; aqui ficam os produtos.
            </p>
          </div>
          <figure className="mt-10 max-w-sm">
            <video
              className="aspect-video w-full rounded-[2rem] bg-black"
              src="/brand/intro-dark.mp4"
              poster="/brand/intro-dark-poster.jpg"
              muted
              playsInline
              preload="none"
              data-play-on-view
              aria-label="Vinheta da Hydra Labs: a primeira logo se formando"
            />
            <figcaption className="mt-3 text-sm text-muted">A primeira logo, que continua no selo dos projetos.</figcaption>
          </figure>
        </div>

        <div data-reveal className="self-start rounded-[3rem] bg-soft px-4 pt-10 pb-4 sm:px-6 sm:pb-6">
          <Mascote nome="sobre" segue className="mx-auto w-40 sm:w-48" />
          <ul className="mt-10 space-y-1">
            {principles.map((p) => (
              <li key={p.title} data-reage={`sobre:${p.humor}`} className="principio">
                <h3 className="font-display text-2xl font-bold">{p.title}</h3>
                <p className="mt-1 leading-relaxed text-muted">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Badge() {
  const variants = [
    { key: "escuro", label: "Para fundo escuro", bg: "bg-[#0b0814]" },
    { key: "claro", label: "Para fundo claro", bg: "bg-white" },
  ] as const;

  return (
    <section id="selo">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <div data-reveal>
          <SectionTitle
            title="Desenvolvido por Hydra Labs"
            text="O selo que vai no rodapé de cada projeto. Copie o código e cole no HTML."
          />
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {variants.map((v) => {
            const src = `${siteUrl}/selo/desenvolvido-por-hydra-labs-${v.key}.svg`;
            const snippet = `<a href="${siteUrl}" target="_blank" rel="noopener">\n  <img src="${src}" alt="Desenvolvido por Hydra Labs" height="28">\n</a>`;
            return (
              <div key={v.key} data-reveal className="min-w-0 rounded-[2rem] bg-soft p-2.5">
                <div className={`flex h-36 items-center justify-center rounded-[1.5rem] ${v.bg}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element -- SVG estático, igual ao que vai nos outros sites */}
                  <img src={`/selo/desenvolvido-por-hydra-labs-${v.key}.svg`} alt="" width={196} height={28} />
                </div>
                <div className="px-3 pt-4 pb-3">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <h3 className="font-display text-xl font-bold">{v.label}</h3>
                    <CopyButton text={snippet} para={v.label.toLowerCase()} />
                  </div>
                  <pre
                    tabIndex={0}
                    role="region"
                    aria-label={`Código do selo ${v.label.toLowerCase()}`}
                    className="foco overflow-x-auto rounded-2xl bg-surface p-4 font-mono text-[13px] leading-relaxed text-muted"
                  >
                    <code>{snippet}</code>
                  </pre>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="mx-auto max-w-6xl px-4 pb-10 sm:px-6">
      <div className="no-roxo relative overflow-hidden rounded-[3rem] px-7 pt-12 sm:px-12 md:flex md:items-end md:justify-between md:gap-8 md:pt-16">
        <div className="pb-10 md:pb-16">
          <p className="max-w-lg font-display text-4xl leading-tight font-bold text-balance sm:text-5xl">
            Acompanhe o que sai do laboratório
          </p>
          <p className="mt-4 max-w-md text-lg text-suave">
            Cada projeto novo aparece aqui e no GitHub assim que fica pronto.
          </p>
          <div className="mt-7">
            <ButtonLink href={githubProfileUrl} {...externo} variant="claro" arrow="out" data-reage="rodape:feliz">
              Seguir no GitHub
            </ButtonLink>
          </div>
        </div>
        <Mascote nome="rodape" tom="claro" segue className="mx-auto -mb-6 w-52 shrink-0 md:mx-0 md:w-72" />
      </div>

      <div className="mt-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-muted">© Hydra Labs · {site.owner}</p>
        <nav aria-label="Rodapé" className="flex flex-wrap justify-center">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="nav-link foco">
              {item.label}
            </a>
          ))}
          <a href={githubProfileUrl} {...externo} className="nav-link foco">
            GitHub
          </a>
          <a href={site.portfolio} {...externo} className="nav-link foco">
            Portfólio
          </a>
        </nav>
      </div>
    </footer>
  );
}

function SectionTitle({ title, text }: { title: string; text?: string }) {
  return (
    <div className="max-w-2xl">
      <h2 className="font-display text-4xl leading-[1.05] font-bold tracking-[-0.01em] text-balance sm:text-5xl">{title}</h2>
      {text && <p className="mt-5 text-lg leading-relaxed text-suave text-pretty">{text}</p>}
    </div>
  );
}
