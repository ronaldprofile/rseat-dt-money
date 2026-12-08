import type { FastifyInstance } from 'fastify'
import type { Prisma, Transaction } from '../generated/prisma/client.js'
import { prisma } from '../database.js'
import {
  idParamsSchema,
  listQuerySchema,
  transactionBodySchema,
  type PaymentOverview as PaymentOverviewResponse,
  type Transaction as TransactionResponse,
  type TransactionSummary,
} from '@dt-money/shared'
import { fromCents, toCents } from '../utils/money.js'
import {
  getPaymentOverview,
  type OutcomePayment,
} from '../utils/paymentStatus.js'

type ListQuery = ReturnType<typeof listQuerySchema.parse>

const orderBy: Record<
  ListQuery['sort'],
  Prisma.TransactionOrderByWithRelationInput[]
> = {
  'date-desc': [{ createdAt: 'desc' }, { id: 'desc' }],
  'price-desc': [{ priceCents: 'desc' }, { id: 'desc' }],
  'price-asc': [{ priceCents: 'asc' }, { id: 'desc' }],
}

function toResponse(
  transaction: Transaction,
  payment?: OutcomePayment
): TransactionResponse {
  return {
    id: transaction.id,
    description: transaction.description,
    // Prisma stores both as plain strings; the body schema keeps them valid
    category: transaction.category as TransactionResponse['category'],
    price: fromCents(transaction.priceCents),
    type: transaction.type as TransactionResponse['type'],
    created_at: transaction.createdAt.toISOString(),
    ...(payment && {
      paymentStatus: payment.status,
      remaining: fromCents(payment.remainingCents),
    }),
  }
}

// The text match runs in memory: SQLite LIKE ignores case for ASCII only,
// and the front matches case-insensitively on accented text too
async function findFiltered(query: ListQuery) {
  const transactions = await prisma.transaction.findMany({
    where: query.type === 'all' ? {} : { type: query.type },
    orderBy: orderBy[query.sort],
  })

  const q = query.q?.trim().toLowerCase()
  if (!q) return transactions

  return transactions.filter((transaction) =>
    transaction.description.toLowerCase().includes(q)
  )
}

async function getOverview() {
  const all = await prisma.transaction.findMany({
    select: { id: true, type: true, priceCents: true, createdAt: true },
  })

  return getPaymentOverview(all)
}

export async function transactionsRoutes(app: FastifyInstance) {
  app.get('/transactions', async (request) => {
    const query = listQuerySchema.parse(request.query)

    const [transactions, overview] = await Promise.all([
      findFiltered(query),
      getOverview(),
    ])

    return transactions.map((transaction) =>
      toResponse(transaction, overview.byId.get(transaction.id))
    )
  })

  app.get('/transactions/summary', async (request): Promise<TransactionSummary> => {
    const query = listQuerySchema.parse(request.query)
    const transactions = await findFiltered(query)

    let income = 0
    let outcome = 0
    for (const transaction of transactions) {
      if (transaction.type === 'income') income += transaction.priceCents
      else outcome += transaction.priceCents
    }

    return {
      income: fromCents(income),
      outcome: fromCents(outcome),
      total: fromCents(income - outcome),
    }
  })

  app.get('/transactions/payment-overview', async (): Promise<PaymentOverviewResponse> => {
    const overview = await getOverview()

    return {
      unpaidTotal: fromCents(overview.unpaidTotalCents),
      unpaidCount: overview.unpaidCount,
      outcomeCount: overview.outcomeCount,
    }
  })

  app.post('/transactions', async (request, reply) => {
    const body = transactionBodySchema.parse(request.body)

    const transaction = await prisma.transaction.create({
      data: {
        description: body.description,
        category: body.category,
        priceCents: toCents(body.price),
        type: body.type,
      },
    })

    return reply.status(201).send(toResponse(transaction))
  })

  app.put('/transactions/:id', async (request, reply) => {
    const { id } = idParamsSchema.parse(request.params)
    const body = transactionBodySchema.parse(request.body)

    const exists = await prisma.transaction.findUnique({ where: { id } })
    if (!exists) return reply.status(404).send({ message: 'Not found' })

    const transaction = await prisma.transaction.update({
      where: { id },
      data: {
        description: body.description,
        category: body.category,
        priceCents: toCents(body.price),
        type: body.type,
      },
    })

    return toResponse(transaction)
  })

  app.delete('/transactions/:id', async (request, reply) => {
    const { id } = idParamsSchema.parse(request.params)

    const exists = await prisma.transaction.findUnique({ where: { id } })
    if (!exists) return reply.status(404).send({ message: 'Not found' })

    await prisma.transaction.delete({ where: { id } })

    return reply.status(204).send()
  })
}
