export type PaymentStatus = 'paid' | 'partial' | 'unpaid'

export interface PaymentInput {
  id: string
  type: string
  priceCents: number
  createdAt: Date
}

export interface OutcomePayment {
  status: PaymentStatus
  // Cents of the outcome the overall balance does not cover
  remainingCents: number
}

export interface PaymentOverview {
  byId: Map<string, OutcomePayment>
  // Always max(outcomes - incomes, 0), in cents
  unpaidTotalCents: number
  unpaidCount: number
  outcomeCount: number
}

// Incomes from every month pay outcomes from the oldest to the newest
export function getPaymentOverview(
  transactions: PaymentInput[]
): PaymentOverview {
  let available = transactions
    .filter((transaction) => transaction.type === 'income')
    .reduce((acc, transaction) => acc + transaction.priceCents, 0)

  const outcomes = transactions
    .filter((transaction) => transaction.type === 'outcome')
    .sort(
      (a, b) =>
        a.createdAt.getTime() - b.createdAt.getTime() ||
        a.id.localeCompare(b.id)
    )

  const byId = new Map<string, OutcomePayment>()
  let unpaidTotalCents = 0
  let unpaidCount = 0

  for (const outcome of outcomes) {
    const covered = Math.min(available, outcome.priceCents)
    const remainingCents = outcome.priceCents - covered

    available -= covered

    const status: PaymentStatus =
      remainingCents === 0 ? 'paid' : covered > 0 ? 'partial' : 'unpaid'

    if (remainingCents > 0) {
      unpaidTotalCents += remainingCents
      unpaidCount += 1
    }

    byId.set(outcome.id, { status, remainingCents })
  }

  return {
    byId,
    unpaidTotalCents,
    unpaidCount,
    outcomeCount: outcomes.length,
  }
}
