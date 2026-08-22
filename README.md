# SpendLens Finance Tracker

SpendLens Finance Tracker is a React and TypeScript dashboard for household or freelancer cashflow review. It models budgets, recurring expenses, category trends, and CSV transaction imports without using private accounts or external APIs.

## Features

- Summary metrics for income, spending, net cashflow, and recurring spend
- Budget usage cards with category-level progress
- Category trend filtering across imported and seed transactions
- CSV import preview for local transaction review
- Transaction table with recurring-expense visibility
- Unit and UI tests for finance analytics, CSV parsing, and dashboard filtering

## Tech Stack

- React
- TypeScript
- Vite
- Vitest
- Testing Library
- oxlint
- pnpm

## Requirements

- Node.js 20 or later
- pnpm 9 or later

## Getting Started

Install dependencies:

```bash
pnpm install
```

Start the development server:

```bash
pnpm dev
```

Run tests:

```bash
pnpm test
```

Run lint:

```bash
pnpm lint
```

Run a production build:

```bash
pnpm build
```

## Project Structure

```text
src/
  data/
    seed.ts
  lib/
    csv.ts
    finance.ts
    money.ts
  test/
    setup.ts
  App.tsx
  types.ts
```

## Data

The app uses fictional local seed data for transactions and budgets. No private bank data, credentials, or third-party integrations are required.
