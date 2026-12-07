import { describe, expect, it } from 'vitest'
import {
  getPaymentOverview,
  type PaymentInput,
} from '../src/utils/paymentStatus.js'

let nextId = 1
const uuid = (n: number) => `00000000-0000-7000-8000-${String(n).padStart(12, '0')}`
const tx = (
  type: 'income' | 'outcome',
  price: number,
  date: string,
  id = uuid(nextId++)
): PaymentInput => ({
  id,
  type,
  priceCents: Math.round(price * 100),
  createdAt: new Date(date),
})

describe('getPaymentOverview', () => {
  it('has no outcomes and nothing unpaid with an empty list', () => {
    const overview = getPaymentOverview([])

    expect(overview.outcomeCount).toBe(0)
    expect(overview.unpaidTotalCents).toBe(0)
  })

  it('marks an outcome paid when incomes cover it', () => {
    const outcome = tx('outcome', 60, '2026-01-02')
    const overview = getPaymentOverview([tx('income', 100, '2026-01-01'), outcome])

    expect(overview.byId.get(outcome.id)).toEqual({
      status: 'paid',
      remainingCents: 0,
    })
  })

  it('pays the oldest outcome first and leaves the next one partial', () => {
    const first = tx('outcome', 60, '2026-01-02')
    const second = tx('outcome', 60, '2026-01-03')
    const overview = getPaymentOverview([
      second,
      tx('income', 100, '2026-01-01'),
      first,
    ])

    expect(overview.byId.get(first.id)?.status).toBe('paid')
    expect(overview.byId.get(second.id)).toEqual({
      status: 'partial',
      remainingCents: 2000,
    })
    expect(overview.unpaidTotalCents).toBe(2000)
    expect(overview.unpaidCount).toBe(1)
  })

  it('marks outcomes unpaid when there is no income', () => {
    const outcome = tx('outcome', 50, '2026-01-02')
    const overview = getPaymentOverview([outcome])

    expect(overview.byId.get(outcome.id)).toEqual({
      status: 'unpaid',
      remainingCents: 5000,
    })
  })

  it('uses incomes from any month, even later than the outcome', () => {
    const outcome = tx('outcome', 50, '2026-01-02')
    const overview = getPaymentOverview([outcome, tx('income', 80, '2026-05-01')])

    expect(overview.byId.get(outcome.id)?.status).toBe('paid')
  })

  it('breaks ties on the same date by id', () => {
    const a = tx('outcome', 100, '2026-01-02', uuid(1001))
    const b = tx('outcome', 100, '2026-01-02', uuid(1002))
    const overview = getPaymentOverview([b, a, tx('income', 100, '2026-01-01')])

    expect(overview.byId.get(uuid(1001))?.status).toBe('paid')
    expect(overview.byId.get(uuid(1002))?.status).toBe('unpaid')
  })

  it('treats a zero-price outcome as paid', () => {
    const outcome = tx('outcome', 0, '2026-01-02')

    expect(getPaymentOverview([outcome]).byId.get(outcome.id)?.status).toBe('paid')
  })

  it('does not leave a fake partial payment with floating point prices', () => {
    const outcome = tx('outcome', 0.3, '2026-01-02')
    const overview = getPaymentOverview([
      tx('income', 0.1, '2026-01-01'),
      tx('income', 0.2, '2026-01-01'),
      outcome,
    ])

    expect(overview.byId.get(outcome.id)?.status).toBe('paid')
  })

  it('keeps unpaidTotal as max(outcomes - incomes, 0)', () => {
    const overview = getPaymentOverview([
      tx('income', 500, '2026-01-01'),
      tx('outcome', 100, '2026-01-02'),
    ])

    expect(overview.unpaidTotalCents).toBe(0)
  })
})
