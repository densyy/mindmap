# <img src="docs/images/favicon.svg" alt="Logo MindMap" width="32" /> 🧠 MindMap

**Suas ideias, organizadas em mapas que fazem sentido.**

Um app de mapas mentais que vive no seu navegador. Rápido, privado e sem cadastro — porque suas ideias não precisam de uma conta na nuvem.

![Svelte](https://img.shields.io/badge/Svelte-5-orange?style=flat-square&logo=svelte)
![SvelteKit](https://img.shields.io/badge/SvelteKit-3-red?style=flat-square&logo=svelte)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-blue?style=flat-square&logo=tailwindcss)
![100% local](https://img.shields.io/badge/dados-100%25%20locais-green?style=flat-square)

🔗 Acesse: https://mindmap.densyy.com

![Fluxo de um mapa no MindMap](docs/images/map-demo.png)

*Da ideia solta à ação: cada bloco tem um lugar — e você enxerga o todo em segundos.*

## Organização que faz sentido

Pastas, mapas e blocos. Simples assim:

`Projetos → Site novo → ideia → detalhe → ação`

Nada de documento gigante e linear. Cada ideia tem um lugar — e você enxerga o todo em segundos.

## Por que você vai gostar

- **Editor visual de verdade** — canvas com zoom, ajuste à tela, adicionar filho e irmão, excluir blocos (até em massa com `Ctrl+A` + `Delete`).
- **3 estruturas de mapa** — balanceada, à direita ou em árvore. Troque quando quiser no painel de propriedades.
- **12 temas de cores** — Claro, Escuro, Oceano, Floresta, Pôr-do-sol, Violeta, Mel, Bordô, Petróleo, Rosa, Areia e Creme. Um clique troca as cores de todos os blocos e setas de uma vez.
- **Pastas com arrastar e soltar** — reordene pastas e mapas; a ordem fica salva.
- **Favoritos com estrela** — marque os mapas importantes e ache tudo numa tela só.
- **Lixeira com confirmação** — nada some sem querer; esvazie quando tiver certeza.
- **Busca global** — "Buscar em todos os mapas" direto no topo.
- **Privacidade de verdade** — nenhum dado sai da sua máquina. Sem login, sem servidor, sem rastreamento.
- **Backup fácil** — exporte tudo em JSON, pré-visualize antes de importar e restaure quando precisar.
- **Sincronização opcional** — envie o backup para o seu Bunny Storage, com backup automático a cada hora.

## Telas

### Editor com canvas

O editor abre o mapa no canvas, com zoom, ajuste à tela e edição visual dos blocos.

### Dentro da pasta

Os mapas ficam agrupados por pasta, com criação via **Novo mapa** e reordenação por arrastar e soltar.

### Favoritos

Os mapas marcados com estrela ficam reunidos na tela de favoritos, com busca global no topo.

### Lixeira

Os itens excluídos aguardam na lixeira, com confirmação antes do esvaziamento definitivo.

### Configurações

A tela de configurações reúne backup (exportar e importar) e a sincronização opcional com o seu storage.

## Comece agora

1. Abra o app publicado neste repositório (build estático em `client/` + `server/`, pronto para GitHub Pages).
2. Crie sua primeira pasta em **Mapas**.
3. Abra a pasta e crie seu primeiro mapa com **Novo mapa**.
4. No editor, adicione filhos e irmãos e monte sua ideia.
5. Pronto: tudo fica salvo no navegador automaticamente.

> Dica: marque os mapas do dia a dia com estrela e use a busca global para pular entre eles.

## Para onde vão os dados

Os dados ficam no seu navegador (IndexedDB + armazenamento local). Não existe servidor. Não existe conta. Não existe telemetria. Se você limpar os dados do site, tudo se perde — por isso existe o backup.

## Como fazer backup

Abra **Configurações**. Existem três caminhos:

1. **Exportar** — baixa um arquivo JSON com mapas, pastas, favoritos e lixeira.
2. **Importar** — selecione um backup para ver o resumo (quantos mapas, pastas, favoritos e itens na lixeira) antes de aplicar.
3. **Sincronização** — configure sua storage zone do Bunny (storage zone, access key e região), teste a conexão e envie na hora ou deixe o backup automático a cada hora ligado.

## Tecnologia

Feito com **Svelte 5 + SvelteKit**, **Tailwind CSS 4**, **canvas @xyflow/svelte** com layouts **dagre**, ícones **Lucide** e validação **zod**. Site 100% estático, sem backend. Gerenciado com **bun** (`bun run dev`, `bun run build`, `bun run preview`, `bun run check`, `bun run lint`).

## Status

Versão **1.0.0**. Este repositório contém o build publicado (`.nojekyll`, `client/`, `server/`, `docs/images/`). Sem commits de código aqui: o código-fonte vive em outro lugar.
