import { describe, expect, it } from 'vitest'

import { budgets, transactions } from '../data/seed'
import { budgetUsage, filterByCategory, getIncome, getNetCashflow, getRecurringSpend, getSpending, spendByCategory } from './finance'

describe('finance analytics', () => {
  it('separates income, spending, net cashflow, and recurring spend', () => {
    expect(getIncome(transactions)).toBe(5400)
    expect(getSpending(transactions)).toBe(2176.8)
    expect(getNetCashflow(transactions)).toBe(3223.2)
    expect(getRecurringSpend(transactions)).toBe(1831.9)
  })

  it('summarizes spending against each budget category', () => {
    const usage = budgetUsage(transactions, budgets)

    expect(usage).toContainEqual({
      category: 'housing',
      limit: 1800,
      percent: 92,
      spent: 1650,
    })
  })

  it('filters transactions by selected category', () => {
    const food = filterByCategory(transactions, 'food')

    expect(food).toHaveLength(1)
    expect(food[0].merchant).toBe('Metro Market')
    expect(filterByCategory(transactions, 'all')).toHaveLength(transactions.length)
  })

  it('groups spending by category without counting income', () => {
    const totals = spendByCategory(transactions)

    expect(totals.income).toBeUndefined()
    expect(totals.software).toBe(49)
  })
})
