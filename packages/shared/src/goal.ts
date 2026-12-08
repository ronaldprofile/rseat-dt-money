import { z } from 'zod'

export const goalParamsSchema = z.object({
  month: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/),
})

export const goalBodySchema = z.object({
  value: z.number().positive().finite(),
})

export type GoalBody = z.infer<typeof goalBodySchema>

// Responses. Values are in BRL, not cents

export interface Goal {
  // YYYY-MM
  month: string
  value: number
}

// GET /goals: sales goal by month (YYYY-MM)
export type MonthlyGoals = Record<string, number>
