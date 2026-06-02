import { BudgetProvider } from './context/BudgetContext'
import { ThemeProvider } from './context/ThemeContext'
import AppShell from './components/layout/AppShell'

export default function App() {
  return (
    <ThemeProvider>
      <BudgetProvider>
        <AppShell />
      </BudgetProvider>
    </ThemeProvider>
  )
}
