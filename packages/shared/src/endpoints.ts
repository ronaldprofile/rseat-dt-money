import type { Goal, GoalBody, MonthlyGoals } from './goal.js'
import type {
  PaymentOverview,
  Transaction,
  TransactionBody,
  TransactionListQuery,
  TransactionSummary,
} from './transaction.js'

// Every endpoint with what it takes and what it returns, in one place.
// Errors: 400 on validation (zod), 404 `{ message: 'Not found' }` on a missing id/month.
export interface ApiEndpoints {
  'GET /transactions': {
    query: TransactionListQuery
    response: Transaction[]
  }
  // Follows the same filters as the list
  'GET /transactions/summary': {
    query: TransactionListQuery
    response: TransactionSummary
  }
  'GET /transactions/payment-overview': {
    response: PaymentOverview
  }
  // 201
  'POST /transactions': {
    body: TransactionBody
    // No payment fields here: they only come from the list
    response: Transaction
  }
  'PUT /transactions/:id': {
    params: { id: string }
    body: TransactionBody
    response: Transaction
  }
  // 204, no body
  'DELETE /transactions/:id': {
    params: { id: string }
    response: void
  }
  'GET /goals': {
    response: MonthlyGoals
  }
  // Creates or replaces the goal of the month
  'PUT /goals/:month': {
    params: { month: string }
    body: GoalBody
    response: Goal
  }
  // 204, no body
  'DELETE /goals/:month': {
    params: { month: string }
    response: void
  }
}

export type ApiEndpoint = keyof ApiEndpoints

export type ApiResponse<E extends ApiEndpoint> = ApiEndpoints[E]['response']
