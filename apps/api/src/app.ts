import cors from '@fastify/cors'
import fastify from 'fastify'
import { ZodError } from 'zod'
import { env } from './env.js'
import { goalsRoutes } from './routes/goals.js'
import { transactionsRoutes } from './routes/transactions.js'

export const app = fastify()

app.register(cors, {
  origin: env.CORS_ORIGIN,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
})

app.setErrorHandler((error, _request, reply) => {
  if (error instanceof ZodError) {
    return reply
      .status(400)
      .send({ message: 'Validation error', issues: error.issues })
  }

  app.log.error(error)
  return reply.status(500).send({ message: 'Internal server error' })
})

app.get('/health', async () => ({ status: 'ok' }))

app.register(transactionsRoutes)
app.register(goalsRoutes)
