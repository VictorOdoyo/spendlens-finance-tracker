import type { Category, Transaction } from '../types'

export function parseTransactionsCsv(csv: string): Transaction[] {
  return csv
    .trim()
    .split(/\r?\n/)
    .slice(1)
    .filter(Boolean)
    .map((line, index) => {
      const [date, merchant, category, amount, recurring] = line.split(',').map((part) => part.trim())
      return {
        id: `import-${index + 1}`,
        date,
        merchant,
        category: category as Category,
        amount: Number(amount),
        recurring: recurring.toLowerCase() === 'true',
      }
    })
}
