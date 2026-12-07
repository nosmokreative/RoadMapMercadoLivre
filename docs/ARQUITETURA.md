# Arquitetura

App de página única em JavaScript puro. Sem framework, sem build, sem dependências externas. Gráficos do Painel e do Quadro são SVG/canvas próprios.

## Arquivos e ordem de carga

```
index.html ─┬─ conteudo.js   núcleo: conteúdo + estado da trilha (state) + render + lições + simulador
            ├─ ws.js         espaço comum (W), SYNC, Estudo, Kanban, automações, Quadro, atalhos
            ├─ perguntas.js  troca os cartões "q" pelas 86 perguntas A–E
            └─ painel.js     Painel + Resultados de mídia
```

Cada arquivo depois do primeiro é um IIFE que **estende** o anterior: lê globais (`state`, `CH`, `render`, `$`…) e reescreve `render` envolvendo a versão anterior. Por isso a ordem dos `<script>` não pode mudar.

## Guias (views)

`VIEWS` em `conteudo.js`:

```
personagem · trilha · missoes · treino · habil · sim · perfil · kit · estudo · kanban · quadro · painel
```

Cada uma é uma `<section class="view" id="v-NOME">` em `index.html`. Navegação: qualquer elemento com `data-go="NOME"` chama `go(NOME)`, que também grava `#NOME` na URL. Antes de criar o personagem, barra e topo ficam ocultos.

- Barra inferior (celular): Trilha · Treino · Estudo · Kanban · Quadro · **Mais** (Missões, Habilidades, Simulador, Perfil, Kit).
- Menu lateral (desktop): todas.

### Adicionar uma guia nova

1. Criar `<section class="view" id="v-nova" aria-label="Nova"></section>` em `index.html`.
2. Incluir `"nova"` em `VIEWS` (`conteudo.js`).
3. Adicionar botão `data-go="nova"` no menu lateral e/ou em `MORE` (`ws.js`).
4. Registrar o render: `WS.views.nova = () => { $("v-nova").innerHTML = ... }`.
5. Se tiver dados próprios, criar um documento em `DOCS` (ver abaixo).

## Dados

### Dois estados

| Objeto | Arquivo | Conteúdo |
|---|---|---|
| `state` | `conteudo.js` | Progresso da trilha: personagem (`char`), lições (`L`), missões (`M`), checks de missão (`MC`), respostas (`B`), habilidades (`SK`), quiz (`q`), marcos (`ms`), dias de treino (`days`), meta diária (`goal`), nichos, simulador |
| `W` | `ws.js` | Espaço de trabalho: colunas e tarefas do Kanban, notas, objetos do Quadro, automações, log de atividade, Painel (`dash`), Resultados (`results`) |
| `UI` | `ws.js` | Preferências locais: visão do Kanban, filtros, tema, modo "Trilha no Kanban" |

### Chaves no `localStorage`

| Chave | Conteúdo |
|---|---|
| `ml-afiliado-roadmap-v5` | `state` |
| `ml-afiliado-ws-v1` | `W` |
| `ml-afiliado-ui-v1` | `UI` (nunca sincroniza) |
| `ml-afiliado-sync-v1` | Metadados de sync: id do aparelho, carimbos de hora, lápides |

Mudar o sufixo de uma chave = começar do zero naquele navegador. Preferir migrar dentro do objeto (`W.v`, `W.mig`).

### Documentos sincronizados — `DOCS`

| Doc | Origem | Merge |
|---|---|---|
| `core` | `state` | Documento inteiro (vence o mais novo) |
| `tasks` | `W.cols`, `W.tasks`, `W.autos`, log | **Por item** |
| `notes` | `W.notes` | **Por item** |
| `board` | `W.board.objs` | **Por item** |
| `dash` | `W.dash` | Documento inteiro |
| `results` | `W.results.rows` | **Por item** |

Para salvar: alterar `W`, depois `WS.saveW("nomeDoDoc")`. Isso grava no `localStorage` e agenda o envio (~1,1 s de debounce).

## Sincronização (`window.SYNC`, v13)

Só roda quando o app está publicado como artefato do Claude (`window.claude.use` existe). Fora disso o status fica `💾 Só neste aparelho` e tudo funciona offline.

1. `init()` pede `claude.use("db")` e `claude.use("user")`, abre a coleção `data/users/<uid>` e escuta `onSnapshot`.
2. Cada doc vira JSON, dividido em pedaços de até 60.000 caracteres (`nome`, `nome~1`, `nome~2`…), com hash para detectar pedaço faltando.
3. Cada item (tarefa, nota, objeto, lançamento) carrega `u` = hora da última mudança local. Ao chegar versão de outro aparelho, junta item a item: **vence o `u` maior**.
4. Exclusões viram lápides (`_del`) por 45 dias, para não ressuscitar o que foi apagado em outro aparelho.
5. Proteção de abertura: nada é marcado como editado até a primeira interação real (`pointerdown`/`keydown`), para a página recém-aberta não sobrescrever a nuvem.
6. Ao esconder ou fechar a página (`visibilitychange`, `pagehide`), envia o que estiver pendente.
7. Re-render vindo da nuvem espera se houver um campo em foco, para não atrapalhar quem está digitando.

Estados do selo: `local` · `loading` · `saving` · `ok` · `offline` · `err`.

## Eventos internos

`WS.emit(evento, payload)` / `WS.listen(evento, fn)` (`"*"` escuta tudo). Usados pelo motor de automações e pelo log de atividade do Painel.

```
task.created  task.updated  task.moved  task.deleted  task.due  task.subsdone
note.created  note.updated  note.deleted
result.added  result.updated  result.deleted
card.created  mission.done
sync.ready    data.remote   theme.changed
```

## Automações (Kanban)

Regras *Quando → Se → Então* em `W.autos`, avaliadas sobre os eventos acima. Log das últimas execuções em `W.alog`.

## Trilha → Kanban

`WS.syncTrilha()` cria tarefas para lições e missões conforme o ajuste **Kit → Trilha no Kanban**: até o capítulo atual (`cur`), todas (`all`) ou desligado (`off`).

## Exportação

PNG do Quadro e do Painel usa `claude.use("downloads")` quando disponível; fora do artefato, cai no download normal do navegador.

## Depuração rápida (console)

| Comando | Mostra |
|---|---|
| `state` | Progresso da trilha |
| `WS.W()` | Espaço de trabalho |
| `SYNC.status()` | Estado da sincronização |
| `SYNC._meta()` | Carimbos e lápides |
| `WS.quizV11` | Alinhamento das perguntas |
