# Esteira da bancada — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Trocar a vitrine de projetos da Hydra Labs por uma esteira lateral presa à rolagem (palco `sticky`), só no computador.

**Architecture:** A matemática da esteira fica num módulo puro (`lib/esteira.ts`), testado com `node --test`. Um componente cliente (`components/project-reel.tsx`) roda um único loop `requestAnimationFrame`, só com a seção visível, e escreve estilos direto nos elementos por ref. No celular (< 768 px) e em erro ou lista vazia, o site continua com o card atual.

**Tech Stack:** Next 16 (App Router), React 19, Tailwind 4, Node 24 (`node --test` com remoção de tipos nativa).

**Spec:** `docs/superpowers/specs/2026-12-15-hydra-labs-esteira-design.md`

## Global Constraints
- Branch `teste-scrolltide`. **Nenhum commit, push ou deploy sem aprovação do João.** Os passos de "commit" deste plano viram "registrar no ledger".
- Nenhuma dependência nova. Sem Lenis.
- Topo, "Por que Hydra?", selo e rodapé não mudam.
- Ritmo de cerca de 85svh de rolagem por projeto. No máximo 8 projetos na esteira, os mais recentes.
- Nenhum `useState` por quadro. Nenhuma `transition` CSS em propriedade que o loop escreve.
- Nenhum ancestral do `sticky` com `overflow: hidden|auto|scroll`.
- Plugin `ai-studio@scrolltide` ligado só neste projeto (`claude plugin enable ai-studio@scrolltide --scope local`).

## Review Focus
1. **Tela entre 768 e 1023 px (tablet ou notebook pequeno):** a esteira cabe sem rolagem lateral da página, e o card em foco não corta os botões.
2. **Foco por Tab num card fora de vista:** a página rola até o card ficar centralizado, e o contador muda junto.
3. **Projeto sem `preview.png` (`image: null`):** o card mostra o `LogoMark` no lugar da capa, sem quebrar o layout.
4. **Redimensionar a janela de 1440 para 390 px com a página aberta:** a seção troca de esteira para lista sem ficar travada nem com espaço vazio.
5. **Clicar em "Projetos" no menu (`#projetos`):** cai no começo do palco, com o contador em `01`.

---

### Task 1: Matemática da esteira

**Files:**
- Create: `lib/esteira.ts`
- Create: `lib/esteira.test.mjs`
- Modify: `package.json` (script `"test": "node --test lib/esteira.test.mjs"`)

**Interfaces:**
- Produces:
  - `MAX_PROJETOS = 8`
  - `SVH_POR_PROJETO = 85`
  - `alturaPalcoSvh(n: number): number`: `n * 85 + 60`, com mínimo de 100.
  - `escolherProjetos<T extends { updatedAt: string }>(lista: T[]): { visiveis: T[]; sobra: number }`: os 8 mais recentes; `sobra` é quantos ficaram de fora.
  - `estiloDoCard(off: number): { opacidade: number; escala: number; deslize: number }`. `off` é a distância do centro do card à linha de foco, em larguras de tela. Com `a = clamp(|off| * 1.6)`: `opacidade = 1 - a*0.55`, `escala = 1 - a*0.07`, `deslize = off * -60`.
  - `indiceMaisPerto(offs: number[]): number`
  - `progressoDoCard(i: number, n: number): number`: o progresso `p` (0–1) do palco que põe o card `i` na linha de foco. É o inverso de `p → k = range(p, 0.04, 0.96)` com `k = i/(n-1)`, e dá 0.5 quando `n = 1`.
  - `clamp`, `range`, `lerp`, como em `patterns/engine.md`.

- [ ] **Step 1: Escrever os testes** em `lib/esteira.test.mjs` (`import { … } from './esteira.ts'`):
  - `alturaPalcoSvh(6) === 570`
  - `alturaPalcoSvh(0) === 100`
  - `escolherProjetos` com 10 itens devolve 8, o primeiro é o de `updatedAt` mais recente e `sobra === 2`.
  - com 6 itens, devolve 6 e `sobra === 0`.
  - `estiloDoCard(0)` dá `{opacidade:1, escala:1, deslize:0}` (use `deepEqual` depois de normalizar `-0`).
  - `estiloDoCard(1)` dá `opacidade≈0.45` e `escala≈0.93`.
  - `indiceMaisPerto([0.4,-0.1,0.3]) === 1`
  - `progressoDoCard(0,6) ≈ 0.04`, `progressoDoCard(5,6) ≈ 0.96` e `progressoDoCard(0,1) === 0.5`.
- [ ] **Step 2: Rodar `npm test`.** Esperado: FAIL, porque o módulo ainda não existe.
- [ ] **Step 3: Implementar `lib/esteira.ts`.** Só sintaxe de TS que some na remoção de tipos: nada de enum nem namespace.
- [ ] **Step 4: Rodar `npm test`.** Esperado: todos passam.
- [ ] **Step 5: Registrar no ledger** (sem commit).

### Task 2: Esteira na página

**Files:**
- Create: `components/project-reel.tsx` (`'use client'`)
- Modify: `app/page.tsx` (`Projects`)
- Modify: `app/globals.css` (classes `.esteira*`)
- Delete from use: `components/project-grid.tsx`. O arquivo fica, só deixa de ser importado.
- Verify: `C:/Users/joana/AppData/Local/Temp/claude/s/587292491323/scratchpad/hl-ref/verifica-esteira.mjs`

**Interfaces:**
- Consumes: tudo da Task 1, além de `Project` (`lib/github.ts`), `ProjectCard` e `ButtonLink`.
- Produces: `ProjectReel({ projects, sobra }: { projects: Project[]; sobra: number })`.

**Comportamento:**
- **Marcação:**
  - `<section id="projetos" style={{height: \`${alturaPalcoSvh(n)}svh\`}}>` contém o `div` `sticky top-0 h-[100svh]`.
  - Coluna da esquerda: título da seção (mesmo texto de hoje), contador `<span>01</span> / 06` (`aria-hidden`) e régua com 40 marcas mais um marcador roxo.
  - Uma `<ol>` com um `<li>` por projeto, cada um com um `ProjectCard` 16:10.
  - Ao fundo, a palavra `LABORATÓRIO` (`aria-hidden`, opacidade cerca de 0.04, `font-display`).
  - Se `sobra > 0`, aparece um link "Ver todos no GitHub" abaixo do contador.
- **Loop:**
  - Usa `IntersectionObserver` para ligar e desligar o `requestAnimationFrame`.
  - A cada quadro: `p = pinProgress`; `kAlvo = range(p, .04, .96)`; `k = lerp(k, kAlvo, 0.14)`. Com movimento reduzido, `k = kAlvo`.
  - Move a trilha com `translate3d(-k*travel)`. Primeiro lê todos os retângulos, depois escreve `estiloDoCard`.
  - A palavra do fundo anda `+k*25vw`.
  - O marcador da régua fica em `left: k*100%`.
  - O contador só é escrito quando o índice muda.
  - Linha de foco em `0.62` da largura da tela.
- **Celular:**
  - Com `matchMedia('(min-width: 768px)')` falso, renderiza a lista vertical de `ProjectCard` sem palco e sem `height`.
  - Acompanha a mudança de tamanho com o evento `change`, guardado em estado: muda só quando cruza 768 px, então é discreto e não conta como estado por quadro.
  - No servidor e no primeiro render: lista vertical, sem pular a tela no celular.
- **Movimento reduzido:** sem suavização, sem deslize da capa e com a palavra do fundo parada.
- **Teclado:** `focusin` num `li` rola até `sectionTop + progressoDoCard(i,n) * (altura - vh)` com `behavior: 'instant'`.
- **Página:**
  - `Projects` chama `escolherProjetos` e renderiza `<ProjectReel projects={visiveis} sobra={sobra} />`.
  - Em erro ou com zero projetos, o `EmptyState` continua como hoje.

- [ ] **Step 1: Ligar o plugin** com `claude plugin enable ai-studio@scrolltide --scope local`, rodado em `D:/desenvolvimento/hydra-labs`.
- [ ] **Step 2: Escrever o script de verificação** `verifica-esteira.mjs`. Ele usa o Playwright do `D:/desenvolvimento/zerei/node_modules` via `createRequire`; o argumento é a URL base. Asserções:
  - **1440×900:** o contador mostra `01` no topo do palco e `06` no fim (`scrollTo(sectionTop + sectionHeight - vh)`).
  - **1440×900:** `scrollWidth <= innerWidth` em 5 pontos do palco.
  - **1440×900:** `getComputedStyle(pin).position === 'sticky'`.
  - **1440×900:** clicar no link `#projetos` deixa o contador em `01`.
  - **1440×900:** Tab até o botão "Código" do 5º card deixa o contador em `05`.
  - **800×900:** sem rolagem lateral; o botão do card em foco fica dentro da tela.
  - **390×844:** não existe nenhum elemento `sticky` na seção, a altura da seção é menor que 6×844 e não há rolagem lateral.
  - **Redimensionar de 1440 para 390:** a seção perde o `height` em `svh`.
  - **Projeto com `image: null`:** não dá pra forçar no navegador, porque os dados vêm do servidor. Confira no código que o card da esteira usa o mesmo ramo `LogoMark` do `ProjectCard`, e registre o resultado como Ruling.
  - Salva capturas em 0, 25, 50, 75 e 100% do palco, no computador e no celular.
- [ ] **Step 3: Rodar contra o site atual** (`npm run build && npm run start -p 3100`). Esperado: FAIL, porque não existe contador.
- [ ] **Step 4: Implementar** `project-reel.tsx`, as classes em `globals.css` e a troca em `page.tsx`.
- [ ] **Step 5: Rodar `npm run lint`, `npm run build`, `npm test` e o script.** Esperado: tudo passa, e as capturas mostram a esteira sem cortes.
- [ ] **Step 6: Registrar no ledger** (sem commit). Parar o servidor 3100 pelo PID.

### Task 3: Antes e depois
- [ ] **Step 1:** Capturar o "antes" do site no ar (https://hydra-labs-studio.vercel.app, que é o `main`) e o "depois" da esteira, nos mesmos pontos e tamanhos. Montar `comparativo-*.png` lado a lado no scratchpad `hl-ref/`.
- [ ] **Step 2:** Parar os servidores que este plano iniciou (pelo PID ou pela porta 3100).
