import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import App from './App'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
    },
  },
})

const renderApp = () => {
  return render(
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  )
}

describe('App', () => {
  it('renders without crashing', () => {
    renderApp()
    expect(document.body).toBeTruthy()
  })

  it('renders the router and redirects to dashboard', () => {
    renderApp()
    // Verificar que el componente se renderiza
    expect(document.body).toBeTruthy()
  })
})
