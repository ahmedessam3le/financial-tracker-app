import { createContext, useContext, useState, useEffect, useMemo } from 'react'
import type { Transaction, BudgetContextValue, CategorySpend, ExpenseCategory } from '../types/transaction'
import { loadState, saveState } from '../lib/storage'
import { EXPENSE_CATEGORIES, CATEGORY_COLORS } from '../constants/categories'
import { currentMonthKey } from '../lib/format'

const BudgetContext = createContext<BudgetContextValue | null>(null)

export function BudgetProvider({ children }: { children: React.ReactNode }) {
  const initial = loadState()
  const [transactions, setTransactions] = useState<Transaction[]>(() => initial.transactions)
  const [monthlyBudget, setMonthlyBudgetState] = useState<number | null>(() => initial.monthlyBudget)

  useEffect(() => {
    saveState({ transactions, monthlyBudget })
  }, [transactions, monthlyBudget])

  const summary = useMemo(() => {
    const result = transactions.reduce(
      (acc, t) => {
        const amount = typeof t.amount === 'number' && isFinite(t.amount) ? t.amount : 0
        if (t.type === 'income') {
          acc.totalIncome += amount
        } else {
          acc.totalExpenses += amount
        }
        return acc
      },
      { totalIncome: 0, totalExpenses: 0, balance: 0 }
    )
    result.balance = result.totalIncome - result.totalExpenses
    return result
  }, [transactions])

  const categoryBreakdown = useMemo<CategorySpend[]>(() => {
    const expenses = transactions.filter((t) => t.type === 'expense')
    return EXPENSE_CATEGORIES.map((cat) => ({
      name: cat as ExpenseCategory,
      value: expenses
        .filter((t) => t.category === cat)
        .reduce((sum, t) => sum + t.amount, 0),
      color: CATEGORY_COLORS[cat] ?? '#71717a',
    })).filter((entry) => entry.value > 0)
  }, [transactions])

  const currentMonthExpenses = useMemo(() => {
    const prefix = currentMonthKey()
    return transactions
      .filter((t) => t.type === 'expense' && t.date.startsWith(prefix))
      .reduce((sum, t) => sum + t.amount, 0)
  }, [transactions])

  function addTransaction(payload: Omit<Transaction, 'id'>) {
    setTransactions((prev) => [
      ...prev,
      { ...payload, id: crypto.randomUUID() },
    ])
  }

  function editTransaction(id: string, updates: Omit<Transaction, 'id'>) {
    setTransactions((prev) =>
      prev.map((t) => (t.id === id ? { ...updates, id } : t))
    )
  }

  function deleteTransaction(id: string) {
    setTransactions((prev) => prev.filter((t) => t.id !== id))
  }

  function setMonthlyBudget(amount: number | null) {
    setMonthlyBudgetState(amount)
  }

  return (
    <BudgetContext.Provider
      value={{
        transactions,
        summary,
        categoryBreakdown,
        monthlyBudget,
        currentMonthExpenses,
        setMonthlyBudget,
        addTransaction,
        editTransaction,
        deleteTransaction,
      }}
    >
      {children}
    </BudgetContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useBudget(): BudgetContextValue {
  const ctx = useContext(BudgetContext)
  if (!ctx) throw new Error('useBudget must be used within BudgetProvider')
  return ctx
}
