---
description: "Diretrizes específicas do Google Antigravity para este workspace, complementando o AGENTS.md sem duplicar regras."
---

# GEMINI.md

Este arquivo complementa @AGENTS.md com convenções específicas do ecossistema **Google Antigravity**. Como o Antigravity carrega `AGENTS.md` e `GEMINI.md` de forma **cumulativa**, evite repetir aqui regras já definidas em @AGENTS.md para preservar o orçamento de contexto.

## Organização de Customizações

- **Regras sempre ativas (`always_on`)**:
  - Use @AGENTS.md para convenções universais do projeto (válidas para qualquer agente).
  - Use este `GEMINI.md` apenas para orientações específicas do Antigravity/Gemini.
  - Mantenha ambos concisos e focados em invariantes duráveis (bem abaixo do limite de 24 KB por arquivo e do orçamento agregado de 20.000 tokens).
- **Regras modulares (`.agents/rules/*.md`)**:
  - Prefira regras modulares quando uma diretriz se aplicar apenas a um domínio ou padrão de arquivos específico.
  - Mantenha `.agents/rules/` plano (sem subpastas, salvo registro explícito em `.agents/rules.json`).
  - Todo arquivo em `.agents/rules/*.md` deve iniciar com frontmatter YAML contendo `trigger` válido (`always_on`, `model_decision`, `glob` ou `manual`) e `description` (e `globs` entre aspas quando `trigger: glob`).
- **Skills (`.agents/skills/<nome>/SKILL.md`)**:
  - Use **regras** para restrições e invariantes; use **skills** para procedimentos passo a passo ou runbooks reutilizáveis carregados sob demanda.

## Diretrizes para Sessões no Antigravity

- Não registre detalhes efêmeros de uma sessão específica (URLs temporárias, tarefas pontuais ou dados transitórios) em arquivos de regra.
- Ao referenciar arquivos do workspace dentro de regras sem embutir seu conteúdo, use `@caminho` (evite `@[label](path)` para arquivos já carregados automaticamente como `AGENTS.md`).
- Sempre valide mudanças de código localmente (como `npm run build`) antes de concluir a resposta.
