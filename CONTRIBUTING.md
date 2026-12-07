# Como contribuir

Guia de fluxo de trabalho do projeto: branches, commits, pull requests e revisão.

> [!NOTE]
> Projeto de autoria própria, com todos os direitos reservados ([LICENSE](LICENSE)). Este guia registra o fluxo de trabalho do autor; contribuições externas só com autorização prévia.

## Índice

- [Antes de começar](#antes-de-começar)
- [Branches](#branches)
- [Commits](#commits)
- [Pull requests](#pull-requests)
- [Etiquetas](#etiquetas)
- [Estilo de código](#estilo-de-código)

## Antes de começar

1. Leia a [arquitetura](docs/ARQUITETURA.md) e, se for mexer em conteúdo, o guia de [edição de conteúdo](docs/CONTEUDO.md).
2. Para bugs ou ideias, abra uma [issue](https://github.com/nosmokreative/RoadMapMercadoLivre/issues/new/choose) usando o modelo adequado.
3. Teste sempre com dados já existentes: o progresso salvo não pode se perder (ver [contrato do app](docs/VERSIONAMENTO.md#o-que-conta-como-contrato-do-app)).

## Branches

A `main` sempre reflete a versão publicada. Todo trabalho acontece em branch própria:

| Prefixo | Uso | Exemplo |
|---|---|---|
| `feat/` | Funcionalidade ou conteúdo novo | `feat/licao-pinterest` |
| `fix/` | Correção | `fix/comissao-eletronicos` |
| `docs/` | Só documentação | `docs/guia-release` |
| `refactor/` | Reorganização interna sem mudar comportamento | `refactor/sync-docs` |
| `chore/` | Release e manutenção | `chore/release-13.1.0` |

## Commits

Seguimos [Conventional Commits](https://www.conventionalcommits.org/pt-br/v1.0.0/):

```
<tipo>(<escopo opcional>): <descrição no imperativo, minúscula, sem ponto>

[corpo opcional: o quê e por quê]

[rodapé opcional: BREAKING CHANGE: ..., Closes #12]
```

| Tipo | Uso | Efeito na versão |
|---|---|---|
| `feat` | Nova funcionalidade ou conteúdo | MINOR |
| `fix` | Correção | PATCH |
| `docs` | Documentação | — |
| `style` | Formatação, sem mudar lógica | — |
| `refactor` | Reorganização sem mudar comportamento | — |
| `perf` | Desempenho | PATCH |
| `chore` | Manutenção, release | — |
| `feat!` / `BREAKING CHANGE:` | Quebra o progresso salvo | MAJOR |

Escopos sugeridos: `trilha`, `perguntas`, `glossario`, `habilidades`, `simulador`, `estudo`, `kanban`, `quadro`, `painel`, `sync`, `ui`.

Exemplos:

```
feat(trilha): adiciona lição sobre cupons no capítulo 4
fix(perguntas): corrige gabarito da questão 37
docs: explica fluxo de release
feat(sync)!: troca formato do documento tasks

BREAKING CHANGE: progresso de tarefas precisa ser migrado; ver CHANGELOG 14.0.0
```

> [!TIP]
> Um commit, uma intenção. Se a mensagem precisa de "e", provavelmente são dois commits.

## Pull requests

1. Título no mesmo padrão dos commits (`feat(trilha): ...`) — ele vira a linha nas notas de versão.
2. Preencha o modelo: o quê, por quê, como testar e checklist.
3. Adicione uma linha em **[Não lançado]** no [`CHANGELOG.md`](CHANGELOG.md), na seção certa.
4. Aplique uma [etiqueta](#etiquetas).
5. Prefira *Squash and merge* para manter a `main` com um commit por PR.

## Etiquetas

Usadas para agrupar as notas de versão automáticas ([`.github/release.yml`](.github/release.yml)):

| Etiqueta | Grupo nas notas |
|---|---|
| `breaking-change` | ⚠️ Mudanças incompatíveis |
| `feature` | ✨ Novidades |
| `conteudo` | 📚 Conteúdo da trilha |
| `bug` | 🐛 Correções |
| `documentation` | 📝 Documentação |
| `skip-changelog` | Não aparece |

## Estilo de código

- JavaScript puro, sem dependências; cada arquivo novo é um IIFE com `"use strict"`.
- Textos da interface em português do Brasil.
- Comentários de seção no padrão já usado: `/* ---------- nome ---------- */`.
- Nada de chave, token ou dado pessoal no repositório.
