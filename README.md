<div align="center">

# 🗺️ Roadmap Afiliado Mercado Livre

**Trilha de estudo gamificada para começar como afiliado do Mercado Livre — com espaço de trabalho para executar o que foi aprendido.**

[![Versão](https://img.shields.io/badge/versão-13.0.0-3483fa)](CHANGELOG.md)
[![Stack](https://img.shields.io/badge/stack-HTML%20%2B%20JS%20puro-f7df1e)](#stack)
[![Dependências](https://img.shields.io/badge/dependências-0-00a650)](#stack)
[![Licença](https://img.shields.io/badge/licença-todos%20os%20direitos%20reservados-555)](LICENSE)
[![Conteúdo](https://img.shields.io/badge/conteúdo%20conferido-out%2F2026-ff7733)](#avisos)

[Começando](#começando) · [Funcionalidades](#funcionalidades) · [Documentação](#documentação) · [Changelog](CHANGELOG.md)

</div>

---

## Índice

- [Sobre](#sobre)
- [Funcionalidades](#funcionalidades)
- [Começando](#começando)
- [Estrutura](#estrutura)
- [Stack](#stack)
- [Documentação](#documentação)
- [Versionamento](#versionamento)
- [Avisos](#avisos)
- [Licença](#licença)

## Sobre

O app ensina, em ordem, tudo o que é preciso para vender como afiliado do Mercado Livre — regras do programa, nicho, produtos, conteúdo, comunidade, métricas e escala — e termina em execução: missões práticas, Kanban, quadro e painel de resultados.

| | |
|---|---|
| **Público** | Uso pessoal |
| **Premissa** | Primeiro tudo é ensinado; o final da trilha é execução |
| **Calendário** | Black Friday 2026 como estudo de campo · Natal como 1ª campanha real |

## Funcionalidades

### Aprender

| Guia | Descrição |
|---|---|
| 🗺️ **Trilha** | 11 capítulos, 30 lições em cartões e 19 missões práticas, com XP, níveis e marcos |
| ⚡ **Treino** | Meta diária e revisão, com sequência de dias |
| ⚔️ **Habilidades** | 11 trilhas paralelas (impostos, vídeo, copy, tráfego pago, automação…) liberadas com o avanço |
| 🛠️ **Missões** | Passo a passo, apps de apoio e campo para registrar o resultado |
| 🧮 **Simulador** | Cliques, conversão, ticket e comissão → ganho mensal, ROAS, ROI e CPC máximo |
| 🏆 **Perfil** | Nível, XP, marcos e personagem |
| 🧰 **Kit** | Glossário com 41 termos, tabela de nichos, ajustes e fontes oficiais |

### Executar

| Guia | Descrição |
|---|---|
| 📚 **Estudo** | Notas, incluindo as feitas durante as lições |
| 📋 **Kanban** | Tarefas com automações *Quando → Se → Então*; lições e missões entram sozinhas |
| 🧩 **Quadro** | Canvas com post-its, formas, setas, caneta, seções, modelos e exportação PNG |
| 📊 **Painel** | Cartões configuráveis e **Resultados de mídia** em 3 blocos: Campanha · Público · Anúncios |

<details>
<summary><b>Capítulos da trilha</b></summary>

| # | Capítulo | Quando | Entrega |
|---|---|---|---|
| 1 | 💡 Como o dinheiro entra | Dias 1–2 | Meta do mês 1 |
| 2 | 🛡️ Regras do jogo | Dia 2 | Regras do canal |
| 3 | 🎯 Nicho, perfil e inscrição | Semana 1 | Nicho, promessa, perfil e inscrição |
| 4 | 🔗 Produtos e links | Semanas 1–2 | Lista de produtos e 1º link |
| 5 | 🪟 Sua vitrine | Semana 2 | Perfil e hub de links |
| 6 | 🎬 Conteúdo que vende | Semanas 2–4 | 7 vídeos publicados |
| 7 | ✍️ Copy e oferta | Semana 3 | Modelo de oferta |
| 8 | 💬 Sua comunidade | Semanas 3–4 | Canal de ofertas no ar |
| 9 | 👹 Chefão: Black Friday | até 27/11 | Plano de batalha da BF |
| 10 | 📊 Medir e melhorar | Toda semana | Rotina de leitura |
| 11 | 🚀 Escalar | Meses 2–3 | Plano de escala |

Antes do capítulo 1: conta de comprador no Mercado Livre e Mercado Pago validado no mesmo CPF.

</details>

<details>
<summary><b>Atalhos de teclado</b></summary>

| Tecla | Ação |
|---|---|
| `?` | Ajuda de atalhos |
| `N` | Novo item na guia atual |
| `Esc` | Fechar janela |
| `V` `H` `S` | Quadro: selecionar, mão, post-it |
| `Ctrl Z` / `Ctrl Shift Z` | Quadro: desfazer / refazer |

</details>

## Começando

Não há instalação nem build. Escolha onde abrir:

| Modo | Como | Dados |
|---|---|---|
| **Artefato do Claude** *(recomendado)* | Publicar `index.html` e os 4 arquivos `.js` | Sincronizados na conta, entre celular e PC |
| **Local** | Abrir `index.html` no navegador | Só neste navegador |
| **GitHub Pages** | *Settings → Pages →* branch `main`, pasta raiz | Só neste navegador |

Para testar localmente com servidor:

```bash
git clone https://github.com/nosmokreative/RoadMapMercadoLivre.git
cd RoadMapMercadoLivre
python -m http.server 8000   # abrir http://localhost:8000
```

> [!TIP]
> O modo de armazenamento aparece em **Kit → Ajustes**: `💾 Só neste aparelho` ou `☁️ Sincronizado`.

## Estrutura

```
.
├── index.html        Layout, estilos e marcação das guias
├── conteudo.js       Conteúdo da trilha + núcleo do app
├── ws.js             Espaço de trabalho, sincronização, Estudo, Kanban, Quadro
├── perguntas.js      Banco de 86 perguntas A–E
├── painel.js         Painel e Resultados de mídia
├── docs/             Documentação técnica
├── .github/          Modelos de issue, PR e notas de versão
├── CHANGELOG.md
├── CONTRIBUTING.md
└── LICENSE
```

> [!IMPORTANT]
> Os scripts dependem da ordem de carga: `conteudo.js` → `ws.js` → `perguntas.js` → `painel.js`.

## Stack

HTML, CSS e JavaScript puros. Sem framework, sem build, sem dependências externas. Gráficos e quadro em SVG/canvas próprios. Persistência em `localStorage` e, quando publicado como artefato, no banco do artefato.

## Documentação

| Documento | Para quê |
|---|---|
| [Índice da documentação](docs/README.md) | Mapa de todos os documentos |
| [Editar conteúdo](docs/CONTEUDO.md) | Lições, missões, perguntas, glossário e habilidades |
| [Arquitetura](docs/ARQUITETURA.md) | Estado, armazenamento, sincronização e guias |
| [Versionamento e releases](docs/VERSIONAMENTO.md) | Quando é patch, feature ou major; como publicar |
| [Contribuição](CONTRIBUTING.md) | Branches, commits e pull requests |
| [Changelog](CHANGELOG.md) | Histórico de versões |

## Versionamento

Segue [Versionamento Semântico](https://semver.org/lang/pt-BR/) e o formato [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/). Regras do projeto em [docs/VERSIONAMENTO.md](docs/VERSIONAMENTO.md).

## Avisos

> [!WARNING]
> Regras, comissões e prazos do programa de afiliados mudam. **Vale sempre o painel oficial do Mercado Livre.** Conteúdo conferido em outubro de 2026.

> [!NOTE]
> Impostos e formalização: confirmar com um contador.

Fontes oficiais: [Termos](https://www.mercadolivre.com.br/ajuda/30228) · [Comissões](https://www.mercadolivre.com.br/ajuda/27913) · [Como recomendar](https://www.mercadolivre.com.br/ajuda/30084)

## Licença

© 2026 nosmokreative. **Todos os direitos reservados.** Código e conteúdo de autoria própria; nenhum uso, cópia ou redistribuição sem autorização por escrito. Ver [LICENSE](LICENSE).

---

<div align="center">
<sub>Feito por <a href="https://github.com/nosmokreative">@nosmokreative</a></sub>
</div>
