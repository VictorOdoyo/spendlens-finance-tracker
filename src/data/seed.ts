import type { Budget, Transaction } from '../types'

export const transactions: Transaction[] = [
  { id: 'txn-1', date: '2026-08-01', merchant: 'Payroll', category: 'income', amount: 5400, recurring: true },
  { id: 'txn-2', date: '2026-08-02', merchant: 'Urban Rent', category: 'housing', amount: -1650, recurring: true },
  { id: 'txn-3', date: '2026-08-03', merchant: 'Metro Market', category: 'food', amount: -184.4, recurring: false },
  { id: 'txn-4', date: '2026-08-04', merchant: 'Cloud IDE', category: 'software', amount: -49, recurring: true },
  { id: 'txn-5', date: '2026-08-05', merchant: 'City Rail', category: 'transport', amount: -72.5, recurring: false },
  { id: 'txn-6', date: '2026-08-06', merchant: 'Power Grid', category: 'utilities', amount: -132.9, recurring: true },
  { id: 'txn-7', date: '2026-08-07', merchant: 'Clinic Plus', category: 'health', amount: -88, recurring: false },
]

export const budgets: Budget[] = [
  { category: 'housing', limit: 1800 },
  { category: 'food', limit: 600 },
  { category: 'transport', limit: 250 },
  { category: 'utilities', limit: 280 },
  { category: 'health', limit: 180 },
  { category: 'software', limit: 120 },
]
