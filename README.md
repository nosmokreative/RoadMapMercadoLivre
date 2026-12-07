# Roadmap Afiliado Mercado Livre

Trilha de estudo gamificada para começar como **afiliado do Mercado Livre** do zero — e um espaço de trabalho para executar o que foi aprendido.

Uso pessoal. Premissa: primeiro tudo é ensinado; o final da trilha é execução. A Black Friday 2026 é estudo de campo; a primeira campanha real é o Natal.

> **Versão atual:** v13 (03/11/2026) — ver [CHANGELOG.md](CHANGELOG.md).

---

## Como abrir

É um app estático: HTML + JavaScript puro, sem build, sem dependências, sem biblioteca de gráficos.

| Onde | Como | Onde ficam os dados |
|---|---|---|
| **Artefato do Claude** (uso principal) | Publicar `index.html` + os 4 `.js` como artefato | Na conta (banco do artefato) — celular e PC sincronizam |
| **Local** | Abrir `index.html` no navegador | Só no `localStorage` daquele navegador |
| **GitHub Pages** | Ativar Pages na branch `main` (raiz) | Só no `localStorage` daquele navegador |

O selo de status (guia **Kit → Ajustes**) mostra o modo: `💾 Só neste aparelho`, `☁️ Sincronizado`, `⚠️ Sem conexão com a nuvem` etc.

Para testar local com servidor (evita bloqueios de `file://`):

```bash
python -m http.server 8000
# abrir http://localhost:8000
```

---

## O que tem dentro

### Aprender

| Guia | O que faz |
|---|---|
| 🗺️ **Trilha** | 11 capítulos, 30 lições em cartões e 19 missões práticas, com XP, níveis e marcos |
| ⚡ **Treino** | Meta diária e revisão, com sequência de dias (🔥) |
| ⚔️ **Habilidades** | 11 trilhas paralelas (impostos, vídeo, copy, tráfego pago, automação…) que destravam com o avanço |
| 🛠️ **Missões** | Lista das missões: passo a passo, apps e campo para registrar o resultado |
| 🧮 **Simulador** | Cliques, conversão, ticket, comissão → ganho mensal, ROAS, ROI, CPC máximo (Ad Spent +12% de tributos Meta) |
| 🏆 **Perfil** | Nível, XP, marcos e personagem |
| 🧰 **Kit** | Glossário (41 termos), tabela de nichos, ajustes, tema e fontes oficiais |

### Executar

| Guia | O que faz |
|---|---|
| 📚 **Estudo** | Notas — inclusive as anotadas na "mesa" durante as lições |
| 📋 **Kanban** | Tarefas estilo ClickUp; lições e missões entram sozinhas; automações *Quando → Se → Então* |
| 🧩 **Quadro** | Canvas estilo FigJam/Miro: post-its, formas, setas, caneta, seções, modelos, PNG |
| 📊 **Painel** | Cartões configuráveis (grade de 12 colunas), modelos, tela cheia, PNG + **Resultados de mídia** em 3 blocos: Campanha · Público · Anúncios |

Atalhos: `?` abre a ajuda de teclado; `N` cria item novo na guia atual; `Esc` fecha janelas.

### Trilha

| # | Capítulo | Quando | Entrega | Lições | Missões |
|---|---|---|---|---|---|
| 1 | 💡 Como o dinheiro entra | Dias 1–2 | Meta do mês 1 | 3 | 1 |
| 2 | 🛡️ Regras do jogo | Dia 2 | Regras do canal | 3 | 1 |
| 3 | 🎯 Nicho, perfil e inscrição | Semana 1 | Nicho, promessa, perfil e inscrição | 4 | 4 |
| 4 | 🔗 Produtos e links | Semanas 1–2 | Lista de produtos e 1º link | 2 | 3 |
| 5 | 🪟 Sua vitrine | Semana 2 | Perfil e hub de links | 2 | 1 |
| 6 | 🎬 Conteúdo que vende | Semanas 2–4 | 7 vídeos publicados | 3 | 3 |
| 7 | ✍️ Copy e oferta | Semana 3 | Modelo de oferta | 2 | 1 |
| 8 | 💬 Sua comunidade | Semanas 3–4 | Canal de ofertas no ar | 3 | 1 |
| 9 | 👹 Chefão: Black Friday | até 27/11 | Plano de batalha da BF | 3 | 2 |
| 10 | 📊 Medir e melhorar | Toda semana | Rotina de leitura | 2 | 1 |
| 11 | 🚀 Escalar | Meses 2–3 | Plano de escala | 3 | 1 |

Antes do capítulo 1 há um *setup* com 2 passos: conta de comprador no Mercado Livre e Mercado Pago validado no mesmo CPF.

O banco tem **86 perguntas** estilo vestibular (A–E, pegadinhas explicadas, gabarito balanceado).

---

## Estrutura do repositório

```
index.html     Layout, CSS e marcação de todas as guias
conteudo.js    Conteúdo da trilha (glossário, capítulos, habilidades) + núcleo do app (estado, render, lições, simulador)
ws.js          Espaço comum (W), sincronização, Estudo, Kanban, automações, Quadro, atalhos
perguntas.js   86 perguntas A–E que substituem os cartões "q" da trilha
painel.js      Painel e Resultados de mídia
docs/          Documentação técnica
```

A ordem de carregamento importa: `conteudo.js` → `ws.js` → `perguntas.js` → `painel.js`.

## Documentação

- [docs/CONTEUDO.md](docs/CONTEUDO.md) — como editar lições, missões, perguntas, glossário e habilidades
- [docs/ARQUITETURA.md](docs/ARQUITETURA.md) — estado, chaves de armazenamento, sincronização e como adicionar uma guia
- [CHANGELOG.md](CHANGELOG.md) — histórico de versões

---

## Avisos

- Regras, comissões e termos do programa mudam. **Vale sempre o painel oficial do Mercado Livre.** Conteúdo conferido em out/2026.
- Impostos e formalização: confirmar com contador.
- Fontes: [Termos ML](https://www.mercadolivre.com.br/ajuda/30228) · [Comissões ML](https://www.mercadolivre.com.br/ajuda/27913) · [Como recomendar](https://www.mercadolivre.com.br/ajuda/30084)
