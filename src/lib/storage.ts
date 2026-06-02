import type { PersistedState, Transaction } from '../types/transaction'
import { INCOME_CATEGORIES, EXPENSE_CATEGORIES } from '../constants/categories'
import { STORAGE_KEY } from '../constants/storage'

const EMPTY: PersistedState = { transactions: [], monthlyBudget: null }
const VALID_TYPES = new Set(['income', 'expense'])
const VALID_CATEGORIES = new Set<string>([...INCOME_CATEGORIES, ...EXPENSE_CATEGORIES])

function isValidTransaction(t: unknown): t is Transaction {
  if (!t || typeof t !== 'object') return false
  const tx = t as Record<string, unknown>
  return (
    typeof tx.id === 'string' &&
    VALID_TYPES.has(tx.type as string) &&
    typeof tx.amount === 'number' && isFinite(tx.amount) && tx.amount >= 0 &&
    VALID_CATEGORIES.has(tx.category as string) &&
    typeof tx.description === 'string' &&
    typeof tx.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(tx.date as string)
  )
}

export function loadState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return EMPTY
    const parsed = JSON.parse(raw) as unknown
    if (!parsed || typeof parsed !== 'object') return EMPTY
    const obj = parsed as Record<string, unknown>
    const transactions = Array.isArray(obj.transactions)
      ? obj.transactions.filter(isValidTransaction)
      : []
    const monthlyBudget =
      typeof obj.monthlyBudget === 'number' && isFinite(obj.monthlyBudget) && obj.monthlyBudget > 0
        ? obj.monthlyBudget
        : null
    return { transactions, monthlyBudget }
  } catch {
    return EMPTY
  }
}

export function saveState(state: PersistedState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch (e) {
    if (e instanceof DOMException && e.name === 'QuotaExceededError') {
      console.warn('localStorage quota exceeded — latest changes were not saved.')
    }
  }
}
