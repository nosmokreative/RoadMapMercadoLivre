# Como editar o conteúdo

Todo o conteúdo didático fica em `conteudo.js` (antes da linha `const UC=`) e em `perguntas.js`. Não há build: editou, salvou, recarregou.

> [!IMPORTANT]
> Regra de ouro: **onde o material de estudo diverge dos termos oficiais do Mercado Livre, vale o oficial.** Ao mudar regra, comissão ou prazo, atualizar também a data de conferência no README.

---

## Glossário — `GLOSS`

```js
var GLOSS = {
  epc: ["EPC", "Ganho médio por clique. Comissão total ÷ cliques."],
  // chave: [rótulo, definição]
};
```

A chave é usada nos textos como `[[epc]]` ou `[[epc|ganho por clique]]` (rótulo customizado). Chave inexistente vira texto simples, sem erro.

## Setup — `SETUP`

Passos antes do capítulo 1 (hoje: conta ML de comprador e Mercado Pago validado).

```js
{ k: "ml", ic: "🛒", n: "Conta no Mercado Livre",
  app: [["Mercado Livre", "https://www.mercadolivre.com.br"]],
  why: "Por que importa (aceita **negrito**)",
  steps: ["Passo 1", "Passo 2"] }
```

## Capítulos — `CH`

```js
{ id: "c4", n: "Produtos e links", ic: "🔗",
  when: "Semanas 1–2",                 // prazo sugerido
  build: "sua lista de produtos e o 1º link", // o que o capítulo entrega
  boss: true,                          // opcional: capítulo-chefão (ex.: Black Friday)
  treino: [["📋", "Título", "Subtítulo"], ...], // tarefas rápidas do Treino
  items: [ /* lições e missões, na ordem */ ] }
```

A ordem de `items` é a ordem da trilha. IDs (`c4`, `c4a`, `c4m1`) ficam gravados no progresso salvo — **não renomear IDs já publicados**, ou o progresso daquele item se perde.

### Lição

```js
{ l: "c4a", n: "Título da lição", cards: [ /* cartões */ ] }
```

### Cartões

| Tipo | Formato | Uso |
|---|---|---|
| `t` | `["t", título, texto]` | Explicação |
| `ex` | `["ex", [títA, txtA, resA], [títB, txtB, resB], moral]` | Comparação de dois casos |
| `k` | `["k", síntese]` | Resumo / ponto-chave |
| `q` | `["q", pergunta, [opções], índiceCerto, porquê]` | Pergunta (ver *Perguntas* abaixo) |

Formatação dentro dos textos:

- `**negrito**`
- linhas que começam com `• ` viram lista
- `[[termo]]` ou `[[termo|rótulo]]` abre o glossário

### Missão

```js
{ m: "c3m1", n: "Pontue 3 nichos",
  why: "Por que fazer",
  steps: ["{go:kit#k-nicho|Abra a tabela de nichos →}", "Passo 2", ...],
  app: [["Mais vendidos", "https://..."]],
  input: { k: "nicho", label: "Nicho escolhido", ph: "Ex.: ...", multi: false },
  q: false,            // opcional: false esconde o botão "Pesquisar como fazer"; string = busca customizada
  needs: "aprovado" }  // opcional: só libera depois da inscrição aprovada no programa
```

- `steps` aceita links: internos `{go:guia|Rótulo}` ou `{go:guia#âncora|Rótulo}` (ex.: `{go:kit#k-nicho|Abra a tabela →}`) e externos `{url:https://...|Rótulo}`.
- A missão só conclui com todos os passos marcados e o `input` preenchido.
- `input.k` precisa ser único em todo o app: é a chave onde a resposta fica salva (`state.B[k]`).

## Perguntas — `perguntas.js`

São 86 perguntas estilo vestibular que **substituem, na ordem**, cada cartão `q` da trilha e depois das habilidades.

```js
{ n: 1,
  antes: "Texto da pergunta original do cartão q",   // âncora de conferência
  q: "Enunciado novo",
  o: ["A", "B", "C", "D", "E"],
  a: 3,                                    // índice da certa (0–4)
  why: "Explicação da certa",
  t: { "0": "Pegadinha da A", "2": "Pegadinha da C" } }  // por que cada errada engana
```

Ao carregar, cada pergunta só substitui o cartão se `antes` bater com o início do texto original. Se não bater, o original fica e o console avisa:

```
[v11] perguntas fora de ordem, mantidas no original: [12, 13]
```

Para conferir: `WS.quizV11` no console mostra `{slots, data, replaced, mismatch}`.

**Ao adicionar ou remover um cartão `q`**, inserir/remover a pergunta correspondente na mesma posição de `perguntas.js` — senão todas as seguintes desalinham. Manter o gabarito balanceado entre A–E.

## Habilidades — `SKILLS`

Trilhas paralelas que aprofundam um tema.

```js
{ id: "s_imp", ic: "🧾", n: "Impostos e formalização", tag: "Proteção",
  unlock: 1,                          // nº de capítulos concluídos para liberar
  color: ["#6b7a8f", "#4d5a6b"],
  apps: [["Nome", "Para quê", "https://..."]],
  lv: [ { n: "Nível 1", cards: [...], task: { n, steps, input } }, ... ] }  // 3 níveis
```

## Progressão

| Constante | Formato |
|---|---|
| `LEVELS` | `[xpMínimo, nome, descrição]` — 9 níveis, de Novato (0) a Lenda do Marketplace (2900) |
| `MILESTONES` | `[id, ícone, título, descrição, xp]` — marcos reais (1º link, 1ª venda, 1º saque…) |
| `XP` | XP por ação: lição 15, perfeita +5, missão 30, baú 50, setup 10, habilidade 25… |
| `BF` | Data da Black Friday usada na contagem regressiva |

## Nichos e simulador

- `DEFN` — linhas padrão da tabela de nichos: `[nome, nota1, nota2, ...]`.
- `SIMK` — IDs dos campos do simulador que são salvos.
- Taxa da Meta sobre Ad Spent: `META_TAX = 0.12` em `painel.js` (o texto do simulador em `index.html` cita o mesmo valor).

## Checklist ao publicar uma mudança de conteúdo

- [ ] IDs existentes não mudaram
- [ ] Nenhum `input.k` repetido
- [ ] Cartões `q` e `perguntas.js` continuam alinhados (`WS.quizV11.mismatch` vazio)
- [ ] Termos `[[...]]` existem no `GLOSS`
- [ ] Linha em **[Não lançado]** no [CHANGELOG](../CHANGELOG.md) — conteúdo novo é MINOR, correção é PATCH ([regras](VERSIONAMENTO.md))
