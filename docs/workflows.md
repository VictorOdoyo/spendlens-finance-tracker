# Workflows

## Budget Review

1. Review summary cards for income, spending, net cashflow, and recurring spend.
2. Compare category usage against budget limits.
3. Filter category trends to focus on one spending area.
4. Review transaction rows for recurring costs that may need cancellation or renegotiation.

## CSV Import Review

1. Paste CSV rows into the import preview.
2. Confirm the imported row count.
3. Review the transaction table after the imported rows are merged with seed data.
4. Run tests before changing parser behavior.

## Quality Checks

Use these commands before pushing:

```bash
pnpm lint
pnpm test
pnpm build
```
