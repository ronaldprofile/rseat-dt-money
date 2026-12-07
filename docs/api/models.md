# Models

Definidos em `apps/api/prisma/schema.prisma` (SQLite).

## Transaction

| Campo | Tipo | Observação |
|---|---|---|
| `id` | `String` (UUID v7) | chave primária, gerada pelo banco; única por transação |
| `description` | `String` | não vazia |
| `category` | `String` | uma de `CATEGORIES` (abaixo) |
| `priceCents` | `Int` | sempre positivo; o sinal vem de `type` |
| `type` | `String` | `income` ou `outcome` |
| `createdAt` | `DateTime` | default `now()`; índice para ordenação |

Categorias: `Venda`, `Investimento`, `Produto`, `Serviço`, `Alimentação`,
`Transporte`, `Moradia`, `Outros`. Qualquer categoria vale para os dois tipos.
`Venda` em uma entrada conta como "vendido" nas metas.

Formato na API (igual à interface `Transaction` do front):

```json
{
  "id": "01a25252-147e-730b-8de9-70b90764f781",
  "description": "Salário",
  "category": "Venda",
  "price": 1500.5,
  "type": "income",
  "created_at": "2026-12-01T12:00:00.000Z"
}
```

Saídas trazem ainda `paymentStatus` (`paid`, `partial` ou `unpaid`) e
`remaining` (reais ainda não cobertos).

## Goal

| Campo | Tipo | Observação |
|---|---|---|
| `id` | `Int` autoincrement | chave primária |
| `month` | `String` único | `YYYY-MM` |
| `valueCents` | `Int` | meta de vendas do mês, maior que zero |

Formato na API: `{ "month": "2026-12", "value": 5000 }`.
