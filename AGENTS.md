# AGENTS.md

Instruções gerais do repositório para todos os agentes de IA e sessões de desenvolvimento.

## Visão Geral do Projeto

- Projeto web em **Next.js (App Router)** com **React**.
- Consulte `package.json` e `README.md` para confirmar versões, dependências e scripts disponíveis antes de fazer suposições.

## Comandos Principais

- Instalar dependências: `npm install`
- Ambiente de desenvolvimento: `npm run dev`
- Build de produção (validação): `npm run build`
- Servidor de produção: `npm run start`
- Caso existam scripts de teste ou lint no `package.json`, execute-os após mudanças relevantes.

## Arquitetura e Convenções

- **App Router**: manter rotas, layouts e estilos em `app/`; não misturar com o legado `pages/`.
- **Server Components por padrão**: manter páginas e componentes como Server Components e isolar `"use client"` apenas nos menores componentes que precisem de estado, eventos ou APIs do navegador.
- **Metadata API**: definir título e metadados via `export const metadata` nos layouts/páginas do App Router.
- **Simplicidade primeiro**: escrever o mínimo de código necessário e evitar adicionar dependências externas sem necessidade real.
- **Consistência**: seguir o estilo, idioma e estrutura já adotados no repositório (por exemplo, JavaScript ou TypeScript conforme configurado no projeto).
- **Qualidade de UI**: usar HTML semântico, manter responsividade básica, bom contraste e atributos de acessibilidade quando aplicáveis.

## Fluxo de Trabalho e Segurança

- Inspecionar os arquivos relevantes antes de propor ou aplicar alterações.
- Manter alterações focadas no pedido atual, evitando refatorações fora de escopo.
- Validar alterações de código com `npm run build` (e testes, se houver) antes de encerrar a tarefa.
- Nunca commitar arquivos gerados, dependências ou segredos (`node_modules/`, `.next/`, `out/`, `.env*.local`).
- Não executar operações de Git que alterem histórico remoto ou descartem trabalho (`git push`, `git reset --hard`, etc.) sem solicitação explícita do usuário.

## Comunicação

- Responder no mesmo idioma utilizado pelo usuário, de forma clara e objetiva.
- Quando houver ambiguidade com impacto relevante em escopo ou arquitetura, perguntar antes de implementar.
