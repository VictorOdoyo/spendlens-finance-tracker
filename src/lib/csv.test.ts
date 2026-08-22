import { describe, expect, it } from 'vitest'

import { parseTransactionsCsv } from './csv'

describe('CSV transaction parsing', () => {
  it('parses imported transactions with typed amounts and recurrence flags', () => {
    const rows = parseTransactionsCsv(`date,merchant,category,amount,recurring
2026-08-11,Transit Card,transport,-44.25,true
2026-08-12,Refund,income,18,false`)

    expect(rows).toEqual([
      {
        amount: -44.25,
        category: 'transport',
        date: '2026-08-11',
        id: 'import-1',
        merchant: 'Transit Card',
        recurring: true,
      },
      {
        amount: 18,
        category: 'income',
        date: '2026-08-12',
        id: 'import-2',
        merchant: 'Refund',
        recurring: false,
      },
    ])
  })
})
