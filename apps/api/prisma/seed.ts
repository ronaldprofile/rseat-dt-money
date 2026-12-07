import { readFileSync } from 'node:fs'
import { z } from 'zod'
import { prisma } from '../src/database.js'
import { transactionBodySchema } from '../src/schemas/transaction.js'
import { goalBodySchema, goalParamsSchema } from '../src/schemas/goal.js'
import { toCents } from '../src/utils/money.js'

// local-storage-data.js is a dump of the front's localStorage
// (`const transactions` and `const monthlyGoals`), not an ES module
const dumpPath = new URL('../local-storage-data.js', import.meta.url)
const dump = new Function(
  `${readFileSync(dumpPath, 'utf-8')}; return { transactions, monthlyGoals }`
)()

const dumpSchema = z.object({
  transactions: z.array(
    transactionBodySchema.extend({ created_at: z.string().datetime() })
  ),
  monthlyGoals: z.record(goalParamsSchema.shape.month, goalBodySchema.shape.value),
})

const { transactions, monthlyGoals } = dumpSchema.parse(dump)

// Replaces the table contents so the database mirrors the dump; ids are new
// uuids, since the old ones were Date.now() values from the browser
await prisma.$transaction([
  prisma.transaction.deleteMany(),
  prisma.goal.deleteMany(),
  prisma.transaction.createMany({
    data: transactions.map((transaction) => ({
      description: transaction.description,
      category: transaction.category,
      priceCents: toCents(transaction.price),
      type: transaction.type,
      createdAt: new Date(transaction.created_at),
    })),
  }),
  prisma.goal.createMany({
    data: Object.entries(monthlyGoals).map(([month, value]) => ({
      month,
      valueCents: toCents(value),
    })),
  }),
])

console.log(
  `Synced ${transactions.length} transactions and ${Object.keys(monthlyGoals).length} goals`
)
