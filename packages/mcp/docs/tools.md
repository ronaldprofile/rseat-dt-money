# dt-money MCP — Tools

O MCP é uma camada fina sobre a API HTTP (`apps/api`, porta `3333` por padrão).
Cada tool valida a entrada com zod, chama um endpoint via cliente HTTP e devolve
o JSON da API como texto. Nada de Prisma/banco dentro do MCP.

```
Cliente MCP (Claude) ──stdio──> packages/mcp ──fetch──> apps/api ──> SQLite
```

## Como prosseguir

1. **Cliente HTTP** (`src/api.ts`): wrapper de `fetch` (nativo no Node 18+, sem
   dependência nova) com `API_URL` vindo de env (default `http://localhost:3333`).
   Trata `204` (sem corpo) e converte erros (`400` com issues do zod, `404`) em
   mensagens legíveis.
2. **Reuso de schemas**: adicionar `@dt-money/shared` como dependência do MCP e
   usar `transactionBodySchema`, `goalBodySchema`, `CATEGORIES` etc. como
   `inputSchema` das tools. Assim as regras (categorias, `price > 0`, formato
   `YYYY-MM`) ficam num lugar só. Atenção: o MCP usa `zod ^3.25`; conferir se a
   versão do `shared` é compatível.
3. **Tools** (`src/tools/transactions.ts`, `src/tools/goals.ts`): cada arquivo
   exporta uma função `registerXTools(server, api)`; o `index.ts` só chama
   as duas dentro de `createMcpServer`.
4. **Erros**: retornar `{ isError: true, content: [...] }` em vez de lançar, para
   o modelo conseguir ler a mensagem e corrigir a chamada.
5. **Config**: registrar no cliente MCP com `API_URL` no `env`; a API precisa
   estar rodando (`npm run dev` no monorepo).
6. **Ajuste pendente**: `package.json` está `"type": "commonjs"` e
   `tsconfig` com `Node16`; confirmar que o `@modelcontextprotocol/server` (ESM)
   importa corretamente nesse modo, senão mudar para `"type": "module"`.

## Tools propostas

Preços são sempre em reais (number decimal); a API converte de/para centavos.

### Transações

| Tool | Endpoint | Entrada | Observações |
|---|---|---|---|
| `list_transactions` | `GET /transactions` | `q?`, `type?` (`all`\|`income`\|`outcome`), `sort?` (`date-desc`\|`price-desc`\|`price-asc`) | Cada saída traz `paymentStatus` (`paid`/`partial`/`unpaid`) e `remaining`. |
| `get_transactions_summary` | `GET /transactions/summary` | mesmos filtros de `list_transactions` | Retorna `income`, `outcome`, `total` dos itens filtrados. |
| `get_payment_overview` | `GET /transactions/payment-overview` | — | `unpaidTotal`, `unpaidCount`, `outcomeCount`. Entradas pagam saídas da mais antiga para a mais nova. |
| `create_transaction` | `POST /transactions` | `description`, `category`, `price` (> 0), `type` | `category` é um enum: Venda, Investimento, Produto, Serviço, Alimentação, Transporte, Moradia, Outros. |
| `update_transaction` | `PUT /transactions/:id` | `id` (uuid) + todos os campos de `create_transaction` | O `PUT` da API substitui tudo; a tool pode buscar a transação antes e mesclar campos parciais (ver abaixo). |
| `delete_transaction` | `DELETE /transactions/:id` | `id` (uuid) | Destrutiva: descrever isso na `description` da tool. |

### Metas

| Tool | Endpoint | Entrada | Observações |
|---|---|---|---|
| `list_goals` | `GET /goals` | — | Retorna um mapa `{ "YYYY-MM": valor }`. |
| `set_goal` | `PUT /goals/:month` | `month` (`YYYY-MM`), `value` (> 0) | Upsert: cria ou atualiza. |
| `delete_goal` | `DELETE /goals/:month` | `month` (`YYYY-MM`) | `404` se não existir. |

## Tools derivadas (opcionais, sem endpoint novo)

Compõem chamadas existentes; úteis porque a API não tem esses endpoints.

| Tool | Como funciona |
|---|---|
| `get_transaction` | A API não tem `GET /transactions/:id`. Filtra o resultado de `GET /transactions` por `id`. Base para o `update` parcial. |
| `update_transaction` (parcial) | `get_transaction` + mescla campos informados + `PUT`. Evita o modelo ter que reenviar tudo. |
| `get_goal_progress` | Dado `month`, cruza `GET /goals` com as saídas do mês (de `GET /transactions?type=outcome`, filtrando por `created_at`) e retorna meta, gasto, restante e percentual. Espelha `apps/web/src/utils/monthlyMetrics.ts`. |
| `get_monthly_report` | Agrupa `GET /transactions` por mês: totais de entrada/saída, saldo e maiores categorias. |
| `list_categories` | Retorna `CATEGORIES` do `@dt-money/shared`, sem chamar a API. Ajuda o modelo a escolher uma categoria válida. |

## Resources e prompts (opcionais)

- Resource `dt-money://categories`: lista de categorias válidas.
- Resource `dt-money://goals`: metas atuais.
- Prompt `monthly-review`: pede resumo do mês, comparação com a meta e as saídas ainda não pagas.

## Ordem sugerida de implementação

1. `src/api.ts` + `list_transactions` (valida o fluxo ponta a ponta).
2. Demais tools de transação (`create`, `update`, `delete`, `summary`, `payment_overview`).
3. Tools de metas.
4. Tools derivadas (`get_goal_progress`, `get_monthly_report`).

## Notas

- Sem autenticação na API hoje; o MCP também não precisa de token. Se a API
  ganhar auth, ler o token de uma env (`API_TOKEN`) no cliente HTTP.
- CORS não afeta o MCP (chamada servidor-a-servidor).
- Marcar `delete_*` e `update_*` como tools destrutivas (annotations
  `destructiveHint`) para o cliente poder pedir confirmação.
