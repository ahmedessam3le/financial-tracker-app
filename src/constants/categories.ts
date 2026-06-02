import type { IncomeCategory, ExpenseCategory } from '../types/transaction'

export const INCOME_CATEGORIES: IncomeCategory[] = [
  'Salary',
  'Freelance',
  'Investment',
  'Other',
]

export const EXPENSE_CATEGORIES: ExpenseCategory[] = [
  'Food',
  'Rent',
  'Transport',
  'Entertainment',
  'Health',
  'Shopping',
  'Utilities',
  'Other',
]

export const CATEGORY_COLORS: Record<string, string> = {
  Food: '#f97316',
  Rent: '#a855f7',
  Transport: '#3b82f6',
  Entertainment: '#ec4899',
  Health: '#10b981',
  Shopping: '#f59e0b',
  Utilities: '#06b6d4',
  Other: '#71717a',
  Salary: '#22c55e',
  Freelance: '#84cc16',
  Investment: '#14b8a6',
}
