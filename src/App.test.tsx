import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import App from './App'

describe('SpendLens dashboard', () => {
  it('filters the transaction table by category and previews CSV imports', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.selectOptions(screen.getByRole('combobox'), 'software')

    expect(screen.getByText('Cloud IDE')).toBeInTheDocument()
    expect(screen.queryByText('Urban Rent')).not.toBeInTheDocument()

    await user.clear(screen.getByRole('textbox'))
    await user.type(screen.getByRole('textbox'), 'date,merchant,category,amount,recurring')

    expect(screen.getByText('0 imported rows ready for review.')).toBeInTheDocument()
  })
})
