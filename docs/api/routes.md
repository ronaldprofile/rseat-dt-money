# Rotas

Base: `http://localhost:3333`. Erros de validação respondem `400`
`{ "message": "Validation error", "issues": [...] }`; id ou mês inexistente
responde `404 { "message": "Not found" }`.

## Transações

### `GET /transactions`
Query (todas opcionais):
- `q`: texto, busca case-insensitive na descrição
- `type`: `all` (padrão), `income` ou `outcome`
- `sort`: `date-desc` (padrão), `price-desc` ou `price-asc`

Resposta `200`: lista de transações. As saídas trazem `paymentStatus` e
`remaining`, calculados sobre **todas** as transações, não só as filtradas.

### `GET /transactions/summary`
Query: `q` e `type`, como acima. Resposta:
`{ "income": 0, "outcome": 0, "total": 0 }`.

### `GET /transactions/payment-overview`
Sem filtros. Resposta:
`{ "unpaidTotal": 0, "unpaidCount": 0, "outcomeCount": 0 }`.

### `POST /transactions`
Body: `{ description, category, price, type }`. Resposta `201` com a transação.

### `PUT /transactions/:id` (id é UUID)
Body igual ao do POST. Mantém `id` e `created_at`. Resposta `200`.

### `DELETE /transactions/:id`
Resposta `204`.

## Metas

### `GET /goals`
Resposta: `{ "2026-12": 5000 }` (mapa mês -> valor, como o `MonthlyGoals`).

### `PUT /goals/:month`
`:month` no formato `YYYY-MM`. Body: `{ value }` (maior que zero). Cria ou
atualiza. Resposta `200` `{ month, value }`.

### `DELETE /goals/:month`
Resposta `204`.

## Saúde

`GET /health` -> `{ "status": "ok" }`.
