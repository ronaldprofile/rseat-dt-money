import { z } from 'zod'
import { CATEGORIES, type Category } from './categories.js'

export const TRANSACTION_TYPES = ['income', 'outcome'] as const

export type TransactionType = (typeof TRANSACTION_TYPES)[number]

export const SORT_ORDERS = ['date-desc', 'price-desc', 'price-asc'] as const

export type TransactionSortOrder = (typeof SORT_ORDERS)[number]

export const PAYMENT_STATUSES = ['paid', 'partial', 'unpaid'] as const

export type PaymentStatus = (typeof PAYMENT_STATUSES)[number]

export const transactionBodySchema = z.object({
  description: z.string().trim().min(1),
  category: z.enum(CATEGORIES),
  price: z.number().positive().finite(),
  type: z.enum(TRANSACTION_TYPES),
})

export const listQuerySchema = z.object({
  q: z.string().optional(),
  type: z.enum(['all', ...TRANSACTION_TYPES]).default('all'),
  sort: z.enum(SORT_ORDERS).default('date-desc'),
})

export const idParamsSchema = z.object({
  id: z.string().uuid(),
})

// Request bodies (what the client sends)

export type TransactionBody = z.infer<typeof transactionBodySchema>

// Defaults are optional on the wire, so this is the input side of the schema
export type TransactionListQuery = z.input<typeof listQuerySchema>

// Responses (what the API returns). Prices are in BRL, not cents

export interface OutcomePayment {
  paymentStatus: PaymentStatus
  // How much of the outcome the overall balance does not cover, in BRL
  remaining: number
}

// paymentStatus and remaining only come on outcomes
export interface Transaction extends Partial<OutcomePayment> {
  id: string
  description: string
  category: Category
  price: number
  type: TransactionType
  // ISO 8601
  created_at: string
}

export interface TransactionSummary {
  income: number
  outcome: number
  // income - outcome
  total: number
}

export interface PaymentOverview {
  // Always max(outcomes - incomes, 0)
  unpaidTotal: number
  unpaidCount: number
  outcomeCount: number
}
