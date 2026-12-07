# Documentação

Mapa da documentação do **Roadmap Afiliado Mercado Livre**. Os documentos seguem a lógica do [Diátaxis](https://diataxis.fr/): cada um responde a uma necessidade diferente.

| Preciso… | Tipo | Documento |
|---|---|---|
| Entender o que é e abrir o app | Visão geral | [README](../README.md) |
| Adicionar ou corrigir lição, missão, pergunta ou termo | Guia prático + referência | [CONTEUDO.md](CONTEUDO.md) |
| Entender como o app guarda e sincroniza dados | Explicação | [ARQUITETURA.md](ARQUITETURA.md) |
| Saber se a mudança é patch, feature ou major e publicar | Guia prático | [VERSIONAMENTO.md](VERSIONAMENTO.md) |
| Criar branch, commit e pull request | Guia prático | [CONTRIBUTING.md](../CONTRIBUTING.md) |
| Ver o que mudou em cada versão | Referência | [CHANGELOG.md](../CHANGELOG.md) |

## Convenções de escrita

- Português do Brasil, frases curtas, voz ativa.
- Um documento, um propósito: guia não explica teoria; explicação não lista passos.
- Títulos com `##` e `###` (o GitHub gera o sumário automaticamente pelo botão *Outline*).
- Links internos sempre relativos (`docs/CONTEUDO.md`), para funcionar em qualquer branch.
- Tabelas para comparar; listas numeradas para passos; blocos de código para tudo que se copia.
- Avisos com a sintaxe do GitHub: `> [!NOTE]`, `> [!TIP]`, `> [!IMPORTANT]`, `> [!WARNING]`.
- Ao mudar o comportamento do app, atualizar o documento correspondente **no mesmo PR**.
