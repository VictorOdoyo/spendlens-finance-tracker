import { useMemo, useState } from 'react'

import './App.css'

import { budgets, transactions } from './data/seed'
import { parseTransactionsCsv } from './lib/csv'
import { budgetUsage, filterByCategory, getIncome, getNetCashflow, getRecurringSpend, getSpending, spendByCategory } from './lib/finance'
import { formatMoney } from './lib/money'
import type { Category } from './types'

const sampleCsv = `date,merchant,category,amount,recurring
2026-08-08,Design Tools,software,-29,true
2026-08-09,Fresh Grocer,food,-74.5,false`

function App() {
  const [category, setCategory] = useState<Category | 'all'>('all')
  const [csvText, setCsvText] = useState(sampleCsv)
  const imported = useMemo(() => parseTransactionsCsv(csvText), [csvText])
  const allTransactions = [...transactions, ...imported]
  const visible = filterByCategory(allTransactions, category)
  const usage = budgetUsage(allTransactions, budgets)
  const categorySpend = spendByCategory(allTransactions)

  return (
    <main className="app">
      <header className="hero">
        <div>
          <p>PERSONAL FINANCE WORKSPACE</p>
          <h1>SpendLens Finance Tracker</h1>
          <span>Budgets, recurring costs, category trends, and CSV imports in one local dashboard.</span>
        </div>
      </header>

      <section className="metrics">
        <article><span>Income</span><strong>{formatMoney(getIncome(visible))}</strong></article>
        <article><span>Spending</span><strong>{formatMoney(getSpending(visible))}</strong></article>
        <article><span>Net cashflow</span><strong>{formatMoney(getNetCashflow(visible))}</strong></article>
        <article><span>Recurring spend</span><strong>{formatMoney(getRecurringSpend(visible))}</strong></article>
      </section>

      <section className="panel">
        <h2>Budget health</h2>
        <div className="budget-grid">
          {usage.map((item) => (
            <article key={item.category}>
              <header><strong>{item.category}</strong><span>{item.percent}%</span></header>
              <meter min={0} max={100} value={Math.min(100, item.percent)} />
              <small>{formatMoney(item.spent)} of {formatMoney(item.limit)}</small>
            </article>
          ))}
        </div>
      </section>

      <section className="split">
        <article className="panel">
          <h2>Category trends</h2>
          <select value={category} onChange={(event) => setCategory(event.target.value as Category | 'all')}>
            <option value="all">All categories</option>
            {budgets.map((budget) => <option value={budget.category} key={budget.category}>{budget.category}</option>)}
          </select>
          <div className="trend-list">
            {Object.entries(categorySpend).map(([name, value]) => (
              <div key={name}><span>{name}</span><strong>{formatMoney(value)}</strong></div>
            ))}
          </div>
        </article>

        <article className="panel">
          <h2>CSV import preview</h2>
          <textarea value={csvText} onChange={(event) => setCsvText(event.target.value)} rows={6} />
          <p>{imported.length} imported rows ready for review.</p>
        </article>
      </section>

      <section className="panel">
        <h2>Transactions</h2>
        <table>
          <thead><tr><th>Date</th><th>Merchant</th><th>Category</th><th>Amount</th><th>Recurring</th></tr></thead>
          <tbody>
            {visible.map((transaction) => (
              <tr key={transaction.id}>
                <td>{transaction.date}</td>
                <td>{transaction.merchant}</td>
                <td>{transaction.category}</td>
                <td>{formatMoney(transaction.amount)}</td>
                <td>{transaction.recurring ? 'yes' : 'no'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  )
}

export default App
