# Hydra Labs: esteira da bancada (teste ScrollTide)

## Por quê
O João quer ver como a Hydra Labs fica com um momento de rolagem marcante, usando o plugin ScrollTide.
É um **teste**: branch local `teste-scrolltide`, sem commit, push nem deploy sem ele aprovar depois de ver.

## O que muda
Só a seção **Projetos** (`#projetos`). O topo (seda roxa, esfera e anel), o "Por que Hydra?", o selo e o rodapé ficam como estão.

## Abordagens consideradas
- **A, esteira da bancada (escolhida pelo João):** a seção trava na tela e os projetos passam de lado conforme a rolagem. O projeto no centro cresce e mostra a ficha. Combina com o HUD que o site já tem.
- **B, trilha do laboratório:** uma linha roxa se desenha e passa pelos projetos em ordem de data. Ficava mais narrativa, mas com cards menores.

## Como fica (computador, a partir de 768 px)
```
┌──────────────────────────────────────────────────────────────┐
│ ── PROJETOS                 [capa]  [ CAPA GRANDE ]  [capa]   │
│ O que já saiu do                     Zerei                    │
│ laboratório                          TypeScript · dez 2026    │
│                                      [Abrir site] [Código]    │
│ 03 / 06                                                       │
│ |||||||||▌|||||||||||  ← régua de marcas, o marcador anda     │
│   L A B O R A T Ó R I O  (palavra gigante, quase invisível,   │
│                           anda devagar no sentido contrário)  │
└──────────────────────────────────────────────────────────────┘
```
- **Palco travado:** a altura é calculada pelo número de projetos, cerca de 85svh de rolagem por projeto, e o conteúdo fica `sticky` em 100svh. Origem: ScrollTide, SELENE "mission log" (`patterns/reel.md` + `engine.md`).
- **Esteira:**
  - Os cards usam a capa 16:10 (`preview.png`).
  - O card mais perto da linha de foco fica nítido e em tamanho cheio. Os outros perdem brilho e diminuem conforme a distância.
  - A capa desliza um pouco dentro da moldura.
  - A ficha do card em foco mostra nome, linguagem, data da última atualização e os botões Abrir site e Código.
  - Origem: SELENE.
- **Contador `03 / 06` e régua de marcas com marcador roxo:** mostram o progresso. Origem: animejs.com, régua do "Scroll Observer".
- **Palavra gigante ao fundo, deslizando contra a esteira:** fica quase transparente e só se move quando a página rola. Não é carrossel infinito. Origem: gsap.com, texto gigante que corre na rolagem.
- **Suavização:** a posição da esteira persegue a rolagem com uma suavização leve, só nessa seção. Não entra Lenis, então a rolagem da página não muda.

## Celular (até 767 px) e casos especiais
- **Celular:** sem palco travado. Fica uma lista vertical com o `ProjectCard` atual, e a rolagem é a normal.
- **Movimento reduzido:** a esteira continua presa à barra de rolagem, porque quem rola é a pessoa. Saem a suavização, o deslize da capa e a palavra do fundo.
- **Teclado e leitor de tela:**
  - A esteira é uma lista ordenada normal.
  - Quando o foco cai num botão de um card fora de vista, a página rola até o card ficar no centro.
- **Erro ou nenhum projeto:** mostra o `EmptyState` atual, sem palco.
- **Muitos projetos:**
  - Mais de 8 projetos: a esteira mostra os 8 mais recentes, e um link "Ver todos no GitHub" fecha a seção.
  - O botão "Ver todos os projetos (+N)" sai.

## Restrições
- Next 16 + Tailwind 4, como o projeto já usa.
- A esteira é um componente cliente (`'use client'`) que recebe os projetos do `Projects` (servidor).
- Um único loop `requestAnimationFrame`, que só roda com a seção na tela e escreve estilos direto nos elementos. Nada de `useState` por quadro.
- Nenhum ancestral com `overflow: hidden` no caminho do `sticky`.
- Nenhuma dependência nova.
- O plugin `ai-studio@scrolltide` é ligado só neste projeto (`--scope local`).

## Fora do escopo
- Trocar o topo, as cores ou as fontes.
- Mexer nas outras seções.
- Lenis.
- Deploy.

## Como confirmar que funciona
- `npm run build` e `npm run lint` passam sem erros.
- Capturas com Playwright em pontos da rolagem, no computador (1440×900) e no celular (390×844):
  - o contador vai de `01` a `06`;
  - não aparece rolagem lateral;
  - no celular a seção não trava.
- Comparativo antes e depois pro João.

## Fica a critério de quem constrói
Os tempos exatos de entrada e saída, o tamanho dos cards e a linha de foco, dentro do ritmo de cerca de 85svh por projeto.
