import { z } from 'zod'

export const goalParamsSchema = z.object({
  month: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/),
})

export const goalBodySchema = z.object({
  value: z.number().positive().finite(),
})
