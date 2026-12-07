# API do DT Money: visão geral

## O que vamos fazer

O front (`apps/web`) não tem backend. Hoje tudo vive em `localStorage`
(`@dt-money:transactions` e `@dt-money:goals`), e busca, filtro, ordenação,
totais e status de pagamento rodam no cliente. A API (`apps/api`, Fastify +
Prisma + SQLite) passa a ser a fonte de dados.

Escopo desta etapa: banco, models e rotas. O front **não** é alterado; trocar o
`localStorage` por chamadas HTTP é a próxima etapa.

## O que cada coisa do front vira

| Front | No backend |
|---|---|
| `Transaction` (`services/transactionsStorage.ts`) | model `Transaction` |
| `Category`, enum fixo de 8 valores (`constants/categories.ts`) | coluna string validada por zod, sem tabela |
| `type` (`income` ou `outcome`) | coluna string validada por zod |
| `MonthlyGoals`, `Record<"YYYY-MM", number>` (`services/goalsStorage.ts`) | model `Goal` |
| Busca por descrição (`SearchForm`) | `GET /transactions?q=` |
| Filtro de tipo e ordenação (`TypeFilter`, `SortFilter`) | `GET /transactions?type=&sort=` |
| `useSummary` (entradas, saídas, total) | `GET /transactions/summary` |
| Status de pagamento das saídas (`utils/paymentStatus.ts`) | calculado na API, nunca persistido |
| Métricas mensais e progresso da meta (`utils/monthlyMetrics.ts`) | continuam no front por enquanto |

## Decisões

- **Preço em centavos.** O banco guarda `priceCents` (inteiro); a API recebe e
  devolve `price` em reais, como o front já usa. Evita erro de ponto flutuante.
- **Id e data são do servidor.** O front usava `Date.now()` como id; a API usa
  UUID v7 (único e ordenável por tempo) e define `created_at` na criação (não
  editável). O front passa a tratar o id como string.
- **Carga inicial.** `npm run db:seed -w api` apaga e recria transações e metas
  a partir de `apps/api/local-storage-data.js` (dump do `localStorage`). Os ids
  antigos são descartados e cada transação recebe um UUID novo.
- **Validação mais estrita que o front.** Descrição não vazia e preço finito
  maior que zero. O formulário do front aceitava vazio e zero.
- **Status de pagamento sobre a lista completa.** Busca e filtro nunca mudam o
  status. Todas as entradas pagam as saídas da mais antiga para a mais nova
  (spec `apps/web/docs/specs/2026-11-23-status-pagamento-saidas.md`).
- **Resumo respeita os filtros**, como o `useSummary` do front.
- **Fuso:** as métricas por mês ficam no front, que agrupa pelo fuso local.
  Se migrarem para a API, será preciso fixar um fuso (ex.: America/Sao_Paulo).

Models em [models.md](models.md), rotas em [routes.md](routes.md).
