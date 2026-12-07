# Versionamento e releases

Como numerar versões, registrar mudanças e publicar uma release.

- **Numeração:** [Versionamento Semântico 2.0.0](https://semver.org/lang/pt-BR/)
- **Registro:** [Keep a Changelog 1.1.0](https://keepachangelog.com/pt-BR/1.1.0/) em [`CHANGELOG.md`](../CHANGELOG.md)
- **Commits:** [Conventional Commits 1.0.0](https://www.conventionalcommits.org/pt-br/v1.0.0/) — ver [CONTRIBUTING](../CONTRIBUTING.md#commits)

---

## Formato da versão

```
MAJOR.MINOR.PATCH        ex.: 13.2.1
```

Até a v13 o app usava só `vN`. A partir de agora `vN` passa a ser `N.0.0` e os próximos números seguem as regras abaixo.

## O que conta como "contrato" do app

No SemVer, *major* sinaliza quebra de compatibilidade. Aqui o que não pode quebrar sem aviso é **o progresso salvo de quem já usa o app**:

- chaves do `localStorage` (`ml-afiliado-*`)
- IDs de capítulos, lições, missões e habilidades (`c4`, `c4a`, `c4m1`, `s_imp`)
- chaves de resposta das missões (`input.k`)
- nomes e formato dos documentos sincronizados (`core`, `tasks`, `notes`, `board`, `dash`, `results`)
- lista e ordem dos arquivos `.js` publicados

## Qual número subir

| Tipo | Quando | Exemplos | Commit | Seção no changelog |
|---|---|---|---|---|
| **PATCH** `13.0.1` | Corrige algo sem mudar comportamento esperado | Erro de digitação, comissão desatualizada, link quebrado, bug de layout, pergunta com gabarito errado | `fix:` | Corrigido |
| **MINOR** `13.1.0` | Acrescenta algo e mantém o progresso salvo | Nova lição ou missão, nova guia, novo cartão no Painel, novo modelo no Quadro | `feat:` | Adicionado / Alterado |
| **MAJOR** `14.0.0` | Quebra o contrato acima | Renomear IDs, trocar chave do `localStorage`, mudar formato de doc sincronizado, reorganizar arquivos | `feat!:` ou rodapé `BREAKING CHANGE:` | Alterado / Removido, com **Incompatível:** |

Documentação, estilo de código e refatorações internas (`docs:`, `style:`, `refactor:`, `chore:`) **não** geram versão sozinhas; entram na próxima release.

> [!TIP]
> Na dúvida entre MINOR e MAJOR: abra o app com dados antigos depois da mudança. Se algo some ou reinicia, é MAJOR.

## Seções do changelog

Usar só as que tiverem itens, nesta ordem:

| Seção | Para |
|---|---|
| **Adicionado** | Funcionalidades ou conteúdo novos |
| **Alterado** | Mudanças em algo que já existia |
| **Obsoleto** | O que será removido em breve |
| **Removido** | O que saiu |
| **Corrigido** | Correções |
| **Segurança** | Vulnerabilidades |

Boas práticas:

- Escrever para quem **usa** o app, não para quem lê o código: "Missão de nicho agora pede 3 candidatos", não "refatora `c3m1.steps`".
- Uma linha por mudança, verbo no particípio ou frase nominal.
- Mudança incompatível começa com **Incompatível:** e diz o que fazer.
- Datas sempre em `AAAA-MM-DD`; versão mais nova no topo.
- Ir anotando em **[Não lançado]** a cada PR, não só no dia da release.

## Checklist de release

1. Conferir que **[Não lançado]** no `CHANGELOG.md` está completo.
2. Decidir o número pela tabela acima.
3. Atualizar a versão em:
   - `CHANGELOG.md` — renomear *Não lançado* para `[X.Y.Z] - AAAA-MM-DD` e criar um *Não lançado* vazio acima
   - `index.html` — `<title>` e rodapé do Kit
   - cabeçalho de cada `.js` (`/* arquivo.js — Roadmap Afiliado ML vX.Y.Z … */`)
   - selo de versão no `README.md`
   - links de comparação no fim do `CHANGELOG.md`
4. Abrir PR `chore(release): X.Y.Z` e fazer merge na `main`.
5. Criar a tag e a release:

   ```bash
   git checkout main && git pull
   git tag -a vX.Y.Z -m "vX.Y.Z"
   git push origin vX.Y.Z
   ```

   No GitHub: *Releases → Draft a new release →* escolher a tag *→ Generate release notes*. As notas saem agrupadas pelas etiquetas dos PRs (configuração em [`.github/release.yml`](../.github/release.yml)). Revisar e colar o trecho do changelog no topo.
6. Republicar o artefato com os arquivos da tag.

## Hotfix

Para correção urgente: branch `fix/descricao` a partir da `main`, PR, merge, subir só o PATCH e seguir os passos 3 a 6.
