import type { FastifyInstance } from 'fastify'
import { prisma } from '../database.js'
import {
  goalBodySchema,
  goalParamsSchema,
  type Goal,
  type MonthlyGoals,
} from '@dt-money/shared'
import { fromCents, toCents } from '../utils/money.js'

export async function goalsRoutes(app: FastifyInstance) {
  app.get('/goals', async (): Promise<MonthlyGoals> => {
    const goals = await prisma.goal.findMany()

    return Object.fromEntries(
      goals.map((goal) => [goal.month, fromCents(goal.valueCents)])
    )
  })

  app.put('/goals/:month', async (request): Promise<Goal> => {
    const { month } = goalParamsSchema.parse(request.params)
    const { value } = goalBodySchema.parse(request.body)

    const valueCents = toCents(value)
    const goal = await prisma.goal.upsert({
      where: { month },
      create: { month, valueCents },
      update: { valueCents },
    })

    return { month: goal.month, value: fromCents(goal.valueCents) }
  })

  app.delete('/goals/:month', async (request, reply) => {
    const { month } = goalParamsSchema.parse(request.params)

    const exists = await prisma.goal.findUnique({ where: { month } })
    if (!exists) return reply.status(404).send({ message: 'Not found' })

    await prisma.goal.delete({ where: { month } })

    return reply.status(204).send()
  })
}
