import type { Budget, Category, Transaction } from '../types'

export function getIncome(transactions: Transaction[]): number {
  return transactions.filter((item) => item.amount > 0).reduce((total, item) => total + item.amount, 0)
}

export function getSpending(transactions: Transaction[]): number {
  return Math.abs(transactions.filter((item) => item.amount < 0).reduce((total, item) => total + item.amount, 0))
}

export function getNetCashflow(transactions: Transaction[]): number {
  return getIncome(transactions) - getSpending(transactions)
}

export function getRecurringSpend(transactions: Transaction[]): number {
  return Math.abs(transactions.filter((item) => item.recurring && item.amount < 0).reduce((total, item) => total + item.amount, 0))
}

export function spendByCategory(transactions: Transaction[]): Record<string, number> {
  return transactions
    .filter((item) => item.amount < 0)
    .reduce<Record<string, number>>((totals, item) => {
      totals[item.category] = (totals[item.category] ?? 0) + Math.abs(item.amount)
      return totals
    }, {})
}

export function budgetUsage(transactions: Transaction[], budgets: Budget[]) {
  const spending = spendByCategory(transactions)
  return budgets.map((budget) => ({
    ...budget,
    spent: spending[budget.category] ?? 0,
    percent: Math.round(((spending[budget.category] ?? 0) / budget.limit) * 100),
  }))
}

export function filterByCategory(transactions: Transaction[], category: Category | 'all'): Transaction[] {
  if (category === 'all') return transactions
  return transactions.filter((item) => item.category === category)
}
