<div align="center">

<img src="./.github/readme/banner.webp" alt="Hydra Labs: estúdio independente de João Ryan" width="100%" />

<p>
  <a href="https://hydra-labs-studio.vercel.app"><img src="https://img.shields.io/badge/Entrar_no_estúdio-hydra--labs--studio.vercel.app-8b5cf6?style=for-the-badge&logo=vercel&logoColor=white" alt="Abrir o site da Hydra Labs" /></a>
</p>

<p>
  <img src="https://img.shields.io/badge/Next.js_16-09070f?style=flat-square&logo=nextdotjs&logoColor=white" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/React_19-20232A?style=flat-square&logo=react&logoColor=61DAFB" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_v4-0F172A?style=flat-square&logo=tailwindcss&logoColor=38BDF8" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/Canvas_2D-3d0d91?style=flat-square&logo=html5&logoColor=c4b5fd" alt="Canvas 2D" />
  <img src="https://img.shields.io/badge/GitHub_REST_API-120e1d?style=flat-square&logo=github&logoColor=ece8f6" alt="GitHub REST API" />
</p>

</div>

---

## O estúdio

A **Hydra Labs** é a casa dos projetos web de [João Ryan](https://github.com/Ryannzadas): sites, ferramentas e experimentos publicados sob uma mesma identidade visual. Em vez de uma lista estática que envelhece a cada repositório novo, o site funciona como um **painel conectado ao GitHub** — basta marcar um projeto público com o tópico `hydra-labs` para ele entrar na vitrine, puxando capa, descrição, tecnologias, link do deploy e código-fonte.

Este repositório também guarda os **arquivos originais da marca** (logos em vetor e vinhetas em vídeo) e hospeda o **selo oficial** que assina o rodapé dos projetos do estúdio.

---

## Painel de operações

<table>
  <tr>
    <td width="58%"><img src="./.github/readme/01-hero.webp" alt="Hero da Hydra Labs com o anel HUD e a esfera 3D" width="100%" /></td>
    <td valign="middle">
      <sub><code>MÓDULO 01 · #topo</code></sub>
      <h3>Núcleo e telemetria</h3>
      A abertura combina tipografia em cascata (<code>Space Grotesk</code> + <code>Geist</code>), botões com atração magnética ao cursor e o <b>núcleo do HUD</b>: um anel técnico em SVG envolvendo uma esfera 3D de partículas em Canvas 2D com o símbolo <b>H</b> no centro.<br /><br />
      Um feixe radial roxo acompanha o ponteiro pelo fundo quadriculado.
    </td>
  </tr>
  <tr>
    <td valign="middle">
      <sub><code>MÓDULO 02 · #projetos</code></sub>
      <h3>Vitrine ligada ao GitHub</h3>
      Uma janela de sistema (<code>hydra-labs / projetos</code>) exibe os projetos que saíram do laboratório. A lista vem direto da API do GitHub e revalida a cada hora.<br /><br />
      Cada card mostra a capa (<code>preview.png</code> do repositório ou o símbolo da Hydra), descrição, até quatro tags de tecnologia e atalhos para <b>Abrir site</b> e <b>Código</b>.
    </td>
    <td width="58%"><img src="./.github/readme/02-projetos.webp" alt="Janela de projetos sincronizada com o GitHub" width="100%" /></td>
  </tr>
  <tr>
    <td width="58%"><img src="./.github/readme/03-sobre.webp" alt="Seção Sobre com vinheta da marca e princípios" width="100%" /></td>
    <td valign="middle">
      <sub><code>MÓDULO 03 · #sobre</code></sub>
      <h3>Origem, vinheta e princípios</h3>
      Conta de onde veio o nome <b>Hydra</b>, aponta para o <a href="https://joao-ryan.vercel.app">portfólio pessoal</a> e toca a vinheta oficial da logo se formando assim que o quadro entra na tela.<br /><br />
      Ao lado, os três compromissos de cada entrega: <b>01 Rápido</b>, <b>02 Acessível</b> e <b>03 Detalhista</b>.
    </td>
  </tr>
  <tr>
    <td valign="middle">
      <sub><code>MÓDULO 04 · #selo</code></sub>
      <h3>Central do selo oficial</h3>
      O selo <i>"Desenvolvido por Hydra Labs"</i> em duas versões — para fundo escuro e para fundo claro — com prévia em tamanho real e botão para copiar o HTML pronto.<br /><br />
      Como os SVGs são servidos pelo próprio domínio do estúdio, qualquer projeto pode referenciá-los direto pela URL ou pelo pacote local.
    </td>
    <td width="58%"><img src="./.github/readme/04-selo.webp" alt="Seção do selo Desenvolvido por Hydra Labs" width="100%" /></td>
  </tr>
</table>

---

## Subsistemas do HUD

<table>
  <tr>
    <td width="50%" valign="top">
      <b>Anel técnico + esfera de Fibonacci</b><br />
      120 marcações polares, 4 arcos roxos e legenda orbital em SVG ao redor de 2.300 pontos projetados em 3D no Canvas 2D.<br /><br />
      <img src="./.github/readme/05-nucleo-hud.webp" alt="Detalhe do anel HUD e da esfera de partículas" width="100%" />
    </td>
    <td width="50%" valign="top">
      <b>Cards com holofote por cursor</b><br />
      Cada card rastreia <code>--mx</code> e <code>--my</code> para acender uma borda radial roxa sob o mouse e elevar o projeto em foco.<br /><br />
      <img src="./.github/readme/06-janela-cards.webp" alt="Detalhe da janela de projetos com efeito spotlight" width="100%" />
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <b>Arquivos mestres da marca</b><br />
      A pasta <code>brand/</code> reúne os vetores originais (escuro, claro e ícone) e quatro versões em vídeo (<code>mp4</code>) da vinheta oficial.<br /><br />
      <img src="./.github/readme/07-marca.webp" alt="Logos em SVG e vinhetas em vídeo da Hydra Labs" width="100%" />
    </td>
    <td width="50%" valign="top">
      <b>Cópia rápida do selo</b><br />
      Um clique em <b>Copiar código</b> envia o snippet HTML para a área de transferência e confirma a ação na hora (<code>Copiado!</code>).<br /><br />
      <img src="./.github/readme/08-selo-copiado.webp" alt="Cartões do selo com confirmação de cópia" width="100%" />
    </td>
  </tr>
</table>

### Telemetria móvel

No celular, o cabeçalho enxuga os links de âncora, o núcleo do HUD assume o topo da leitura e a esfera 3D reduz automaticamente a malha de **2.300 para 1.280 partículas** (900 na esfera + 380 no anel equatorial) para manter a rotação leve. Quem navega com `prefers-reduced-motion: reduce` recebe a esfera renderizada em quadro único estático e todas as seções abertas sem transições forçadas.

<p align="center"><img src="./.github/readme/09-celular.webp" alt="Hydra Labs no celular" width="90%" /></p>

---

## Engenharia do estúdio

| Subsistema | Como funciona |
|---|---|
| **Sincronização com o GitHub** | `lib/github.ts` consulta `users/Ryannzadas/repos?per_page=100&sort=pushed`, filtra repositórios públicos não arquivados com o tópico `hydra-labs`, limpa tópicos internos (`hydra-labs`, `portfolio`), formata o título (`prettify`) e ordena pelo `pushed_at` mais recente. |
| **Detecção de capa (`preview.png`)** | Para cada repositório filtrado, o servidor faz uma requisição `HEAD` para `raw.githubusercontent.com/.../preview.png` no branch padrão. Se existir, usa a imagem otimizada pelo `next/image`; se não, exibe o símbolo da Hydra sobre fundo iluminado. |
| **Cache de servidor (`use cache`)** | Usa a diretiva `"use cache"` do Next.js 16 com `cacheTag("github")` e `cacheLife("hours")` quando a resposta da API é válida, ou `cacheLife("minutes")` em caso de falha, evitando estourar o limite da API sem token. |
| **Esfera 3D (`Orb`)** | Canvas 2D puro sem WebGL nem bibliotecas externas: distribui pontos numa esfera de Fibonacci com uma faixa equatorial inclinada (`bandTilt`), aplica rotação 3D + perspectiva (`2.6 / (2.6 + z)`) e interpola cor e tamanho pela profundidade. Um `IntersectionObserver` e o evento `visibilitychange` pausam o `requestAnimationFrame` quando o canvas não está visível. |
| **Anel técnico (`HudRing`)** | SVG puro com arcos calculados por trigonometria (`M ... A ...`), marcações a cada 3° e texto circulando num `<textPath>` em rotação reversa via CSS keyframes. |
| **Efeitos globais (`Effects`)** | Um único componente client-side gerencia a entrada por rolagem (`[data-reveal]`), as coordenadas do cursor para o holofote (`[data-spotlight]`), a reprodução automática da vinheta ao entrar em 50% da área visível (`video[data-play-on-view]`) e o estado `data-scrolled` do cabeçalho. |
| **Atração magnética (`Magnetic`)** | Calcula o deslocamento do ponteiro em relação ao centro do botão (`strength = 0.3`) usando `translate3d` e devolve o elemento ao eixo com curva de mola (`cubic-bezier(0.34, 1.56, 0.64, 1)`). Desativa sozinho em telas de toque. |

---

## Planta da bancada

```text
hydra-labs/
├── app/
│   ├── globals.css          # tokens do tema (@theme), animações do HUD, spotlight, cards e reduced-motion
│   ├── icon.svg             # favicon em vetor com o símbolo H
│   ├── layout.tsx           # fontes (Geist, Geist Mono, Space Grotesk), Open Graph e <Effects />
│   └── page.tsx             # seções: Header, Hero, Projects, About, Badge e Footer
├── brand/                   # arquivos originais da marca (SVGs claro/escuro/ícone e 4 vinhetas .mp4)
├── components/
│   ├── button.tsx           # botões com seta animada e suporte opcional ao wrapper magnético
│   ├── copy-button.tsx      # botão "Copiar código" com feedback "Copiado!"
│   ├── effects.tsx          # IntersectionObservers (reveal e vídeo), spotlight de mouse e scroll state
│   ├── hud-ring.tsx         # anel técnico em SVG com arcos, 120 ticks e texto orbital
│   ├── logo.tsx             # Logo completa e LogoMark em SVG inline
│   ├── magnetic.tsx         # microinteração magnética para cursores de mouse
│   ├── orb.tsx              # esfera 3D de partículas em Canvas 2D
│   └── project-card.tsx     # card da vitrine com capa ou fallback, tags e ações
├── lib/
│   ├── github.ts            # busca, filtro por tópico hydra-labs, checagem de preview.png e cache
│   └── site.ts              # metadados do estúdio e resolução automática da URL pública
└── public/
    ├── brand/               # ativos públicos servidos pelo site (logos, vinheta dark e poster)
    └── selo/                # SVGs oficiais do selo "Desenvolvido por Hydra Labs" (claro e escuro)
```

---

## Colocar um projeto na vitrine

Todo repositório público de [@Ryannzadas](https://github.com/Ryannzadas) com o tópico **`hydra-labs`** entra automaticamente na seção **Projetos** (o cache atualiza a cada 1 hora):

1. **Tópico obrigatório:** adicione `hydra-labs` nos *Topics* do repositório no GitHub.
2. **Capa do card (opcional):** coloque um arquivo `preview.png` na raiz do branch padrão (`main` ou `master`). Sem ele, o card usa o ícone da Hydra Labs.
3. **Botão "Abrir site" (opcional):** preencha o campo *Website* nas configurações do repositório com a URL do deploy.
4. **Descrição e tecnologias:** a descrição do repositório vira o resumo do card, e a linguagem principal + até quatro tópicos (exceto `hydra-labs` e `portfolio`) viram as pílulas de tecnologia.

<details>
<summary><b>Usar o selo "Desenvolvido por Hydra Labs" em outro README</b></summary>
<br />

Copie os SVGs de `public/selo/` para o projeto (ou aponte para `https://hydra-labs-studio.vercel.app/selo/...`) e use `<picture>` para alternar entre o tema escuro e o claro do GitHub:

```html
<a href="https://hydra-labs-studio.vercel.app">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./public/hydra-labs-selo-escuro.svg" />
    <img src="./public/hydra-labs-selo-claro.svg" alt="Desenvolvido por Hydra Labs" height="28" />
  </picture>
</a>
```

</details>

---

## Subir o estúdio localmente

**1. Pré-requisitos:** Node.js 20 ou mais novo, com npm.

**2. Clonar e instalar**

```bash
git clone https://github.com/Ryannzadas/hydra-labs-studio.git
cd hydra-labs-studio
npm install
```

**3. Rodar em desenvolvimento**

```bash
npm run dev        # http://localhost:3000
```

**4. Conferir lint e build de produção**

```bash
npm run lint
npm run build
```

<details>
<summary><b>Variáveis de ambiente opcionais</b> (<code>.env.local</code>)</summary>
<br />

O site funciona sem nenhuma variável configurada. Se quiser evitar o limite anônimo da API do GitHub durante o desenvolvimento, crie um `.env.local` baseado no `.env.example`:

| Variável | Para quê |
|---|---|
| `GITHUB_TOKEN` | Token pessoal do GitHub (sem escopos especiais para repositórios públicos). Sobe o limite da API de **60 para 5.000 requisições/hora**. |
| `NEXT_PUBLIC_SITE_URL` | URL pública usada nos metadados e no snippet do selo. Na Vercel é detectada sozinha via `VERCEL_PROJECT_PRODUCTION_URL`; localmente assume `http://localhost:3000`. |

</details>

---

## Referências de design

- [animejs.com](https://animejs.com/): o anel técnico do hero (`components/hud-ring.tsx`), com marcações de escala girando devagar, arcos traçados na entrada e legenda correndo na borda.
- [motion.dev](https://motion.dev/): a esfera 3D de partículas com anel equatorial girando no núcleo do HUD (`components/orb.tsx`).

---

<div align="center">

<a href="https://hydra-labs-studio.vercel.app">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./public/selo/desenvolvido-por-hydra-labs-escuro.svg" />
    <img src="./public/selo/desenvolvido-por-hydra-labs-claro.svg" alt="Desenvolvido por Hydra Labs" height="28" />
  </picture>
</a>

</div>
