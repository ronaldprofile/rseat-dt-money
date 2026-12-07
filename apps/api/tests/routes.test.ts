import { beforeEach, describe, expect, it } from 'vitest'
import { app } from '../src/app.js'
import { prisma } from '../src/database.js'

const body = (overrides = {}) => ({
  description: 'Salário',
  category: 'Venda',
  price: 100,
  type: 'income',
  ...overrides,
})

const create = (data: object) =>
  app.inject({ method: 'POST', url: '/transactions', payload: data })

beforeEach(async () => {
  await prisma.transaction.deleteMany()
  await prisma.goal.deleteMany()
})

describe('transactions', () => {
  it('creates a transaction with price in reais and a server date', async () => {
    const res = await create(body({ price: 1500.5 }))

    expect(res.statusCode).toBe(201)
    expect(res.json()).toMatchObject({ price: 1500.5, type: 'income' })
    expect(res.json().id).toMatch(/^[0-9a-f-]{36}$/)
    expect(res.json().created_at).toMatch(/^\d{4}-\d{2}-\d{2}T/)
  })

  it('rejects invalid bodies', async () => {
    expect((await create(body({ description: '  ' }))).statusCode).toBe(400)
    expect((await create(body({ price: 0 }))).statusCode).toBe(400)
    expect((await create(body({ category: 'Compra' }))).statusCode).toBe(400)
  })

  it('searches the description ignoring case and accents in casing', async () => {
    await create(body({ description: 'Almoço no Mac' }))
    await create(body({ description: 'Salário' }))

    const res = await app.inject({ url: '/transactions?q=ALMOÇO' })

    expect(res.json()).toHaveLength(1)
    expect(res.json()[0].description).toBe('Almoço no Mac')
  })

  it('filters by type and sorts by price', async () => {
    await create(body({ price: 10 }))
    await create(body({ price: 30 }))
    await create(body({ price: 20, type: 'outcome' }))

    const incomes = await app.inject({
      url: '/transactions?type=income&sort=price-desc',
    })
    const asc = await app.inject({ url: '/transactions?sort=price-asc' })

    expect(incomes.json().map((t: { price: number }) => t.price)).toEqual([30, 10])
    expect(asc.json().map((t: { price: number }) => t.price)).toEqual([10, 20, 30])
  })

  it('computes payment status over all transactions, not the filtered list', async () => {
    await create(body({ price: 100 }))
    await create(body({ price: 60, type: 'outcome', description: 'A' }))
    await create(body({ price: 60, type: 'outcome', description: 'B' }))

    const res = await app.inject({ url: '/transactions?type=outcome&sort=date-desc' })
    const byDescription = Object.fromEntries(
      res.json().map((t: { description: string }) => [t.description, t])
    )

    expect(byDescription.A).toMatchObject({ paymentStatus: 'paid', remaining: 0 })
    expect(byDescription.B).toMatchObject({ paymentStatus: 'partial', remaining: 20 })
  })

  it('does not add payment fields to incomes', async () => {
    await create(body())

    const [income] = (await app.inject({ url: '/transactions' })).json()

    expect(income).not.toHaveProperty('paymentStatus')
  })

  it('summarizes the filtered list', async () => {
    await create(body({ price: 100 }))
    await create(body({ price: 40, type: 'outcome' }))

    const all = await app.inject({ url: '/transactions/summary' })
    const outcomes = await app.inject({ url: '/transactions/summary?type=outcome' })

    expect(all.json()).toEqual({ income: 100, outcome: 40, total: 60 })
    expect(outcomes.json()).toEqual({ income: 0, outcome: 40, total: -40 })
  })

  it('reports the payment overview', async () => {
    await create(body({ price: 50 }))
    await create(body({ price: 80, type: 'outcome' }))

    const res = await app.inject({ url: '/transactions/payment-overview' })

    expect(res.json()).toEqual({ unpaidTotal: 30, unpaidCount: 1, outcomeCount: 1 })
  })

  it('updates keeping id and created_at, and deletes', async () => {
    const created = (await create(body())).json()

    const updated = await app.inject({
      method: 'PUT',
      url: `/transactions/${created.id}`,
      payload: body({ description: 'Novo', price: 5 }),
    })
    const removed = await app.inject({
      method: 'DELETE',
      url: `/transactions/${created.id}`,
    })
    const again = await app.inject({
      method: 'DELETE',
      url: `/transactions/${created.id}`,
    })

    expect(updated.json()).toMatchObject({
      id: created.id,
      created_at: created.created_at,
      description: 'Novo',
      price: 5,
    })
    expect(removed.statusCode).toBe(204)
    expect(again.statusCode).toBe(404)
  })

  it('rejects an id that is not a uuid', async () => {
    const res = await app.inject({ method: 'DELETE', url: '/transactions/123' })

    expect(res.statusCode).toBe(400)
  })
})

describe('goals', () => {
  it('upserts, lists as a month map and deletes', async () => {
    const put = (value: number) =>
      app.inject({ method: 'PUT', url: '/goals/2026-12', payload: { value } })

    await put(5000)
    await put(6000.5)
    const list = await app.inject({ url: '/goals' })
    const removed = await app.inject({ method: 'DELETE', url: '/goals/2026-12' })
    const missing = await app.inject({ method: 'DELETE', url: '/goals/2026-12' })

    expect(list.json()).toEqual({ '2026-12': 6000.5 })
    expect(removed.statusCode).toBe(204)
    expect(missing.statusCode).toBe(404)
  })

  it('rejects a bad month or a non positive value', async () => {
    const badMonth = await app.inject({
      method: 'PUT',
      url: '/goals/2026-13',
      payload: { value: 10 },
    })
    const badValue = await app.inject({
      method: 'PUT',
      url: '/goals/2026-12',
      payload: { value: 0 },
    })

    expect(badMonth.statusCode).toBe(400)
    expect(badValue.statusCode).toBe(400)
  })
})
