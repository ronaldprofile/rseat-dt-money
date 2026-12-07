import { TransactionsContextProvider } from './contexts/Transactions/TransactionProvider'
import { GoalsContextProvider } from './contexts/Goals/GoalsProvider'
import { QueryClientProvider } from '@tanstack/react-query'
import { ThemeProvider } from 'styled-components'
import { Transactions } from './pages/Transactions'
import { queryClient } from './lib/queryClient'
import { GlobalStyles } from './styles/global'
import { defaultTheme } from './styles/themes/default'

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={defaultTheme}>
        <GlobalStyles />

        <TransactionsContextProvider>
          <GoalsContextProvider>
            <Transactions />
          </GoalsContextProvider>
        </TransactionsContextProvider>
      </ThemeProvider>
    </QueryClientProvider>
  )
}
