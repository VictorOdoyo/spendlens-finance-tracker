# Architecture

SpendLens is intentionally client-only. The application keeps financial examples in local seed data and calculates dashboard state in pure TypeScript helpers.

## Layers

- `src/data` contains fictional transactions and budget limits.
- `src/lib` contains finance, CSV, and formatting helpers.
- `src/App.tsx` composes the dashboard, filters, import preview, and transaction table.
- `src/test` configures browser-like test assertions.

## Review Boundaries

The project avoids external services so contributors can run checks without secrets. Future integrations should keep parsing, validation, and financial calculations in small pure functions before connecting to network-backed data sources.
