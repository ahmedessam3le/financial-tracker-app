export type TransactionType = 'income' | 'expense'

export type IncomeCategory = 'Salary' | 'Freelance' | 'Investment' | 'Other'

export type ExpenseCategory =
  | 'Food'
  | 'Rent'
  | 'Transport'
  | 'Entertainment'
  | 'Health'
  | 'Shopping'
  | 'Utilities'
  | 'Other'

export type Category = IncomeCategory | ExpenseCategory

export interface Transaction {
  id: string
  type: TransactionType
  amount: number
  category: Category
  description: string
  date: string // "YYYY-MM-DD"
}

export interface PersistedState {
  transactions: Transaction[]
  monthlyBudget: number | null
}

export interface BudgetSummary {
  totalIncome: number
  totalExpenses: number
  balance: number
}

export interface CategorySpend {
  name: ExpenseCategory
  value: number
  color: string
}

export interface BudgetContextValue {
  transactions: Transaction[]
  summary: BudgetSummary
  categoryBreakdown: CategorySpend[]
  monthlyBudget: number | null
  currentMonthExpenses: number
  setMonthlyBudget: (amount: number | null) => void
  addTransaction: (payload: Omit<Transaction, 'id'>) => void
  editTransaction: (id: string, updates: Omit<Transaction, 'id'>) => void
  deleteTransaction: (id: string) => void
}
