import { useState } from 'react'
import Modal from './Modal'
import { useBudget } from '../../context/BudgetContext'
import { INCOME_CATEGORIES, EXPENSE_CATEGORIES } from '../../constants/categories'
import { todayKey } from '../../lib/format'
import type { Transaction, TransactionType, Category } from '../../types/transaction'

interface AddTransactionModalProps {
  isOpen: boolean
  onClose: () => void
  editingTransaction?: Transaction | null
}

interface FormProps {
  editingTransaction: Transaction | null | undefined
  onClose: () => void
}

function TransactionForm({ editingTransaction, onClose }: FormProps) {
  const { addTransaction, editTransaction } = useBudget()

  const initialType: TransactionType = editingTransaction?.type ?? 'expense'
  const initialCategories = initialType === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES

  const [type, setType] = useState<TransactionType>(initialType)
  const [amount, setAmount] = useState(editingTransaction ? String(editingTransaction.amount) : '')
  const [category, setCategory] = useState<string>(editingTransaction?.category ?? initialCategories[0])
  const [description, setDescription] = useState(editingTransaction?.description ?? '')
  const [date, setDate] = useState(editingTransaction?.date ?? todayKey())
  const [error, setError] = useState('')

  const categories = type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES

  function handleTypeChange(next: TransactionType) {
    setType(next)
    const nextCategories = next === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES
    setCategory(nextCategories[0])
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const parsed = parseFloat(amount)
    if (!amount || isNaN(parsed) || parsed <= 0) {
      setError('Please enter a valid amount greater than 0.')
      return
    }
    const validCategories: readonly string[] = type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES
    if (!category || !validCategories.includes(category)) {
      setError('Please select a valid category.')
      return
    }
    const payload = {
      type,
      amount: parsed,
      category: category as Category,
      description: description.trim(),
      date,
    }
    if (editingTransaction) {
      editTransaction(editingTransaction.id, payload)
    } else {
      addTransaction(payload)
    }
    onClose()
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
          {editingTransaction ? 'Edit Transaction' : 'Add Transaction'}
        </h2>
        <button
          onClick={onClose}
          className="text-zinc-400 hover:text-zinc-600 dark:text-zinc-500 dark:hover:text-zinc-300 transition-colors text-xl leading-none"
        >
          ×
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Type toggle */}
        <div>
          <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-2">Type</label>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => handleTypeChange('income')}
              className={`flex-1 py-2 rounded-xl text-sm font-medium transition-colors ${
                type === 'income'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200'
              }`}
            >
              Income
            </button>
            <button
              type="button"
              onClick={() => handleTypeChange('expense')}
              className={`flex-1 py-2 rounded-xl text-sm font-medium transition-colors ${
                type === 'expense'
                  ? 'bg-red-600 text-white'
                  : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200'
              }`}
            >
              Expense
            </button>
          </div>
        </div>

        {/* Amount */}
        <div>
          <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1.5">
            Amount (EGP)
          </label>
          <input
            type="number"
            min="0.01"
            step="0.01"
            value={amount}
            onChange={(e) => { setAmount(e.target.value); setError('') }}
            placeholder="0.00"
            required
            className="w-full bg-zinc-100 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 rounded-xl px-4 py-2.5 text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 dark:placeholder-zinc-600 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-500 transition-colors"
          />
        </div>

        {/* Category */}
        <div>
          <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1.5">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full bg-zinc-100 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 rounded-xl px-4 py-2.5 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-500 transition-colors"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Description */}
        <div>
          <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1.5">
            Description <span className="text-zinc-400 dark:text-zinc-600">(optional)</span>
          </label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="What was this for?"
            maxLength={80}
            className="w-full bg-zinc-100 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 rounded-xl px-4 py-2.5 text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 dark:placeholder-zinc-600 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-500 transition-colors"
          />
        </div>

        {/* Date */}
        <div>
          <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1.5">Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
            className="w-full bg-zinc-100 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 rounded-xl px-4 py-2.5 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-500 transition-colors dark:[color-scheme:dark]"
          />
        </div>

        {error && <p className="text-red-500 dark:text-red-400 text-sm">{error}</p>}

        <div className="flex gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 text-sm font-medium transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className={`flex-1 py-2.5 rounded-xl text-white text-sm font-medium transition-colors ${
              type === 'income'
                ? 'bg-emerald-600 hover:bg-emerald-500'
                : 'bg-red-600 hover:bg-red-500'
            }`}
          >
            {editingTransaction ? 'Save Changes' : `Add ${type === 'income' ? 'Income' : 'Expense'}`}
          </button>
        </div>
      </form>
    </div>
  )
}

export default function AddTransactionModal({ isOpen, onClose, editingTransaction }: AddTransactionModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      {/* key resets all form state when switching between add/edit or between different transactions */}
      <TransactionForm
        key={editingTransaction?.id ?? 'new'}
        editingTransaction={editingTransaction}
        onClose={onClose}
      />
    </Modal>
  )
}
