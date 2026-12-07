# Changelog

Todas as mudanças relevantes deste projeto ficam registradas aqui.

O formato segue o [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/) e o projeto adota o [Versionamento Semântico](https://semver.org/lang/pt-BR/) a partir da 13.0.0. Regras em [docs/VERSIONAMENTO.md](docs/VERSIONAMENTO.md).

> As versões anteriores à 13.0.0 foram reconstruídas a partir dos comentários do código e do rodapé do app. Datas não registradas aparecem como `—`.

## [Não lançado]

### Adicionado

- Documentação profissional: README, índice em `docs/`, guias de conteúdo, arquitetura e versionamento.
- `CONTRIBUTING.md` com convenção de commits, branches e pull requests.
- Arquivo `LICENSE`: todos os direitos reservados.
- Modelos de issue (bug, melhoria, conteúdo), de pull request e configuração de notas de versão automáticas em `.github/`.

## [13.0.0] - 2026-11-03

### Adicionado

- Sincronização por item: celular e PC editam ao mesmo tempo sem perder alterações; vence a mudança mais recente de cada tarefa, nota, objeto ou lançamento.
- Exclusões guardadas por 45 dias para não reaparecerem vindas de outro aparelho.

### Alterado

- **Incompatível:** app dividido em arquivos separados (`conteudo.js`, `ws.js`, `perguntas.js`, `painel.js`). Publicações antigas de arquivo único precisam ser substituídas por inteiro.

## [12.0.0] - —

### Adicionado

- Guia **Painel**: cartões configuráveis em grade de 12 colunas, modo de edição, modelos, exportação PNG e tela cheia.
- **Resultados de mídia** em 3 blocos (Campanha, Público, Anúncios) com Investimento, ROAS, Ad Spent, GMV e linha geral.

## [11.0.0] - —

### Alterado

- Cartões de pergunta substituídos por 86 questões estilo vestibular: 5 alternativas, pegadinhas explicadas e gabarito balanceado.

## [10.0.0] - —

### Adicionado

- Base comum de dados, eventos internos e sincronização com o banco do artefato.
- Guias **Estudo**, **Kanban** e **Quadro**.
- Automações *Quando → Se → Então* no Kanban.
- Atalhos globais, ajuda de teclado e melhorias de acessibilidade.

## [9.0.0] - —

### Adicionado

- Guia **Missões** e atalhos.

### Alterado

- Menu reorganizado em 7 abas.

## [8.0.0] - —

### Adicionado

- Mesa de estudo: anotações durante as lições.

### Alterado

- Layout responsivo para celular e desktop.

## [4.0.0] - —

### Alterado

- Conteúdo da trilha reescrito a partir do roteiro de estudos e das regras oficiais do programa (out/2026).

[Não lançado]: https://github.com/nosmokreative/RoadMapMercadoLivre/compare/v13.0.0...HEAD
[13.0.0]: https://github.com/nosmokreative/RoadMapMercadoLivre/releases/tag/v13.0.0
