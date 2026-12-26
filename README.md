<div align="center">

<img src="./.github/readme/capa.webp" alt="Hydra Labs: a casa dos projetos do João Ryan, com o mascote roxo saindo de uma colina" width="100%" />

<p>
  <a href="https://hydra-labs-studio.vercel.app"><img src="https://img.shields.io/badge/Visitar_o_mascote-hydra--labs--studio.vercel.app-784aeb?style=for-the-badge&logo=vercel&logoColor=white" alt="Abrir o site da Hydra Labs" /></a>
</p>

<p>
  <img src="https://img.shields.io/badge/Next.js_16-17121f?style=flat-square&logo=nextdotjs&logoColor=white" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/React_19-20232A?style=flat-square&logo=react&logoColor=61DAFB" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_v4-0F172A?style=flat-square&logo=tailwindcss&logoColor=38BDF8" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/SVG_+_CSS-784aeb?style=flat-square&logo=svg&logoColor=white" alt="SVG e CSS" />
</p>

<h3>Manual de cuidados do mascote</h3>

</div>

## Carteirinha

| | |
|---|---|
| **Nome** | Hydra Labs |
| **Espécie** | Hidra de três pontas, roxa e simpática |
| **Tutor** | [João Ryan](https://github.com/Ryannzadas) |
| **Criado por** | João e Celeste |
| **Trabalho** | Receber quem chega e mostrar os sites, ferramentas e experimentos do estúdio |
| **Feito de** | SVG e CSS, sem vídeo e sem biblioteca de animação |

O site é a casa de todos os projetos web da Hydra Labs. A vitrine conversa com o GitHub: um repositório público marcado com o tópico `hydra-labs` aparece sozinho, com capa, descrição e links. Este repositório também guarda os arquivos da marca e hospeda o selo que assina o rodapé dos projetos.

## Os quatro humores

Ele não fica rodando em loop. Cada cara responde a alguma coisa que aconteceu de verdade.

<table>
  <tr>
    <td align="center" width="25%"><img src="./public/brand/mascote/mascote-neutro.svg" alt="Mascote neutro" width="130" /><br /><b>Neutro</b><br />Em repouso. Pisca de vez em quando e acompanha o cursor com os olhos.</td>
    <td align="center" width="25%"><img src="./public/brand/mascote/mascote-pensando.svg" alt="Mascote pensando" width="130" /><br /><b>Pensando</b><br />Uma capa está carregando, o GitHub não respondeu ou a página não existe.</td>
    <td align="center" width="25%"><img src="./public/brand/mascote/mascote-piscadela.svg" alt="Mascote piscadela" width="130" /><br /><b>Piscadela</b><br />O código do selo foi copiado, ou você está indo conhecer o João.</td>
    <td align="center" width="25%"><img src="./public/brand/mascote/mascote-feliz.svg" alt="Mascote feliz" width="130" /><br /><b>Feliz</b><br />Você vai ver os projetos, chegou ao último da fila ou clicou nele.</td>
  </tr>
</table>

## Um passeio pela casa

As imagens abaixo acompanham o tema do seu GitHub, claro ou escuro.

**1. Chegue e diga oi.** Mexa o mouse para ele olhar, clique para ele pular. O botão com dois olhinhos troca o tema: de olhos abertos é dia, fechados é noite.

<picture><source media="(prefers-color-scheme: dark)" srcset="./.github/readme/casa-topo-escuro.webp" /><img src="./.github/readme/casa-topo-claro.webp" alt="Topo do site com o mascote saindo da colina roxa" width="100%" /></picture>

**2. Role a esteira de projetos.** No computador, os projetos passam de lado conforme a rolagem e um mini mascote marca o caminho. No tema escuro, o fundo vai anoitecendo. No celular vira uma lista simples.

<picture><source media="(prefers-color-scheme: dark)" srcset="./.github/readme/casa-projetos-escuro.webp" /><img src="./.github/readme/casa-projetos-claro.webp" alt="Esteira de projetos com o mini mascote marcando a posição" width="100%" /></picture>

**3. Descubra de onde veio o nome.** A história do nick, a vinheta da primeira logo e os três princípios. O mascote muda de cara em cada um.

<picture><source media="(prefers-color-scheme: dark)" srcset="./.github/readme/casa-sobre-escuro.webp" /><img src="./.github/readme/casa-sobre-claro.webp" alt="Seção Por que Hydra com o mascote e os princípios" width="100%" /></picture>

**4. Leve o selo.** Escolha a versão para fundo claro ou escuro e copie o código. Se a cópia funcionar, ele pisca. Se o navegador recusar, ele avisa.

<picture><source media="(prefers-color-scheme: dark)" srcset="./.github/readme/casa-selo-escuro.webp" /><img src="./.github/readme/casa-selo-claro.webp" alt="Seção do selo com o código copiado" width="100%" /></picture>

**5. Cabe no bolso.**

<p align="center"><img src="./.github/readme/bolso.webp" alt="Quatro telas do site no celular, nos temas claro e escuro" width="100%" /></p>

## O que ele come

Repositórios públicos de [@Ryannzadas](https://github.com/Ryannzadas). Para colocar um projeto no prato:

1. **Tópico (obrigatório):** adicione `hydra-labs` nos *Topics* do repositório.
2. **Capa:** coloque um `preview.png` na raiz do branch padrão. Sem ele, o mascote ocupa o lugar.
3. **Botão "Abrir site":** preencha o campo *Website* do repositório.
4. **Texto:** a descrição do repositório vira o resumo do card, junto com a linguagem principal e a data da última atualização.

A lista é refeita a cada hora. A esteira mostra os 8 projetos mais recentes e leva ao GitHub para ver o resto.

## Truques que ele sabe

| Truque | Como funciona |
|---|---|
| **Trocar de cara** | `components/mascote.tsx` desenha todas as expressões num SVG só. O atributo `data-humor` escolhe qual aparece, por CSS. |
| **Olhar, piscar e pular** | `components/vida.tsx` cuida de todos os mascotes da página num lugar só. Só mexe nos que estão na tela, e o intervalo do piscar é sorteado. |
| **Reagir a qualquer elemento** | Basta escrever `data-reage="heroi:feliz"` num link. Vale para mouse, toque e teclado. |
| **Buscar projetos** | `lib/github.ts` consulta a API do GitHub no servidor, filtra pelo tópico, procura o `preview.png` e guarda em cache por uma hora (por minutos, se der erro). |
| **Puxar a esteira** | `lib/esteira.ts` tem só a matemática, com testes. `components/project-reel.tsx` aplica o resultado na tela, um quadro por vez, e segue o foco do teclado. |
| **Ficar quieto** | Com `prefers-reduced-motion`, ele não pisca, não segue e não pula. As expressões ainda trocam. |

## A casinha por dentro

```text
hydra-labs-studio/
├── app/
│   ├── globals.css          # cores tiradas do mascote, temas claro e escuro, botões e expressões
│   ├── icon.svg             # ícone da aba, com o rosto simplificado para caber em 16 px
│   ├── layout.tsx           # fontes (Gabarito e Figtree), Open Graph e tema antes da primeira pintura
│   ├── not-found.tsx        # página 404
│   └── page.tsx             # topo, projetos, sobre, selo e rodapé
├── brand/                   # arquivos originais da primeira logo e vinhetas em vídeo
├── components/
│   ├── mascote.tsx          # o mascote e seus quatro humores
│   ├── vida.tsx             # olhar, piscar, pular e reagir
│   ├── capa.tsx             # capa do projeto, com estados de carregamento e falha
│   ├── project-reel.tsx     # esteira (computador) e lista (celular)
│   ├── project-card.tsx     # card de projeto
│   ├── copy-button.tsx      # copiar o código do selo
│   ├── tema.tsx             # botão de tema claro e escuro
│   ├── button.tsx           # botões em pílula
│   └── logo.tsx             # mascote e nome
├── lib/
│   ├── esteira.ts           # matemática da esteira, com testes ao lado
│   ├── github.ts            # projetos vindos do GitHub
│   └── site.ts              # nome, descrição e endereço público
└── public/
    ├── brand/               # primeira logo, vinheta e a pasta mascote/ com os SVGs prontos
    └── selo/                # selo "Desenvolvido por Hydra Labs", claro e escuro
```

## Levar para casa

Você precisa do Node.js 20.9 ou mais novo.

1. Clone o projeto e instale as dependências:

   ```bash
   git clone https://github.com/Ryannzadas/hydra-labs-studio.git
   cd hydra-labs-studio
   npm install
   ```

2. Rode e abra `http://localhost:3000`:

   ```bash
   npm run dev
   ```

3. Antes de enviar uma mudança, confira:

   ```bash
   npm test
   npm run lint
   npm run build
   ```

<details>
<summary><b>Variáveis de ambiente, todas opcionais</b> (<code>.env.local</code>)</summary>
<br />

| Variável | Para quê |
|---|---|
| `GITHUB_TOKEN` | Sobe o limite da API do GitHub de 60 para 5.000 consultas por hora. Não precisa de nenhuma permissão especial. |
| `NEXT_PUBLIC_SITE_URL` | Endereço público usado nos metadados e no código do selo. Na Vercel é detectado sozinho; localmente vale `http://localhost:3000`. |

</details>

<details>
<summary><b>Usar o selo em outro README</b></summary>
<br />

Copie os SVGs de `public/selo/` para o projeto e troque entre claro e escuro com `<picture>`:

```html
<a href="https://hydra-labs-studio.vercel.app">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./public/hydra-labs-selo-escuro.svg" />
    <img src="./public/hydra-labs-selo-claro.svg" alt="Desenvolvido por Hydra Labs" height="28" />
  </picture>
</a>
```

</details>

## Quem inspirou

- [Cue Design](https://github.com/madewithcue/cuedesign): a ideia de um personagem com expressões por estado, vista no Thinking Bot. O desenho e o código daqui são próprios.
- [transitions.dev](https://transitions.dev): a interface limpa com botões em pílula.
- [HorizonX](https://horizonx.so): o título central com a imagem subindo por baixo.
- [ScrollTide](https://github.com/scrolltide/ai-studio-skill): o padrão da esteira presa à rolagem.

<div align="center">
<br />

<a href="https://hydra-labs-studio.vercel.app">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./public/selo/desenvolvido-por-hydra-labs-escuro.svg" />
    <img src="./public/selo/desenvolvido-por-hydra-labs-claro.svg" alt="Desenvolvido por Hydra Labs" height="28" />
  </picture>
</a>

</div>
