import { z } from 'zod'

export const CATEGORIES = [
  'Venda',
  'Investimento',
  'Produto',
  'Serviço',
  'Alimentação',
  'Transporte',
  'Moradia',
  'Outros',
] as const

export const transactionBodySchema = z.object({
  description: z.string().trim().min(1),
  category: z.enum(CATEGORIES),
  price: z.number().positive().finite(),
  type: z.enum(['income', 'outcome']),
})

export const listQuerySchema = z.object({
  q: z.string().optional(),
  type: z.enum(['all', 'income', 'outcome']).default('all'),
  sort: z.enum(['date-desc', 'price-desc', 'price-asc']).default('date-desc'),
})

export const idParamsSchema = z.object({
  id: z.string().uuid(),
})
