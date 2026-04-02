import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { Provider } from '@/components/ui/provider'
import App from '@/App'

describe('App', () => {
  it('renders the heading', () => {
    render(
      <Provider>
        <App />
      </Provider>,
    )
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('ig-mkt-ui')
  })
})
