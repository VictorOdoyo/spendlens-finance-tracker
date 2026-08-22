export type Category = 'housing' | 'food' | 'transport' | 'utilities' | 'health' | 'software' | 'income'

export interface Transaction {
  id: string
  date: string
  merchant: string
  category: Category
  amount: number
  recurring: boolean
}

export interface Budget {
  category: Category
  limit: number
}
