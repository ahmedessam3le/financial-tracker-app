import { useState } from 'react'
import { useBudget } from '../../context/BudgetContext'
import { formatCurrency } from '../../lib/format'

export default function BudgetProgress() {
  const { monthlyBudget, currentMonthExpenses, setMonthlyBudget } = useBudget()
  const [editing, setEditing] = useState(false)
  const [inputValue, setInputValue] = useState('')
  const [inputError, setInputError] = useState('')

  const percent = monthlyBudget && monthlyBudget > 0
    ? Math.min((currentMonthExpenses / monthlyBudget) * 100, 100)
    : 0
  const isOver = monthlyBudget !== null && currentMonthExpenses > monthlyBudget

  function startEditing() {
    setInputValue(monthlyBudget !== null ? String(monthlyBudget) : '')
    setInputError('')
    setEditing(true)
  }

  function handleSave() {
    const parsed = parseFloat(inputValue)
    if (!inputValue.trim() || isNaN(parsed) || parsed <= 0) {
      setInputError('Please enter a valid amount greater than 0.')
      return
    }
    setMonthlyBudget(parsed)
    setInputError('')
    setEditing(false)
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Enter') handleSave()
    if (e.key === 'Escape') { setEditing(false); setInputError('') }
  }

  function handleRemove() {
    setMonthlyBudget(null)
    setInputError('')
    setEditing(false)
  }

  if (monthlyBudget === null && !editing) {
    return (
      <div className="bg-white dark:bg-zinc-900 border border-dashed border-zinc-300 dark:border-zinc-700 rounded-2xl p-5 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Monthly Budget</p>
          <p className="text-xs text-zinc-500 mt-0.5">Set a spending limit to track this month's expenses</p>
        </div>
        <button
          onClick={startEditing}
          className="flex-shrink-0 px-4 py-2 rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-600 dark:text-zinc-300 hover:text-zinc-800 dark:hover:text-zinc-100 text-sm font-medium transition-colors"
        >
          Set Budget
        </button>
      </div>
    )
  }

  if (editing) {
    return (
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5">
        <div className="flex items-center gap-3">
          <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300 flex-shrink-0">Monthly Budget (EGP)</p>
          <input
            type="number"
            min="1"
            step="1"
            value={inputValue}
            onChange={(e) => { setInputValue(e.target.value); setInputError('') }}
            onKeyDown={handleKeyDown}
            autoFocus
            placeholder="e.g. 10000"
            className="flex-1 bg-zinc-100 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 rounded-xl px-3 py-2 text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 dark:placeholder-zinc-600 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-500 text-sm transition-colors"
          />
          <button
            onClick={handleSave}
            className="flex-shrink-0 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-medium transition-colors"
          >
            Save
          </button>
          <button
            onClick={() => { setEditing(false); setInputError('') }}
            className="flex-shrink-0 px-3 py-2 rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-500 dark:text-zinc-400 text-sm transition-colors"
          >
            Cancel
          </button>
          {monthlyBudget !== null && (
            <button
              onClick={handleRemove}
              className="flex-shrink-0 px-3 py-2 rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-red-500 dark:text-red-400 hover:text-red-600 dark:hover:text-red-300 text-sm transition-colors"
            >
              Remove
            </button>
          )}
        </div>
        {inputError && <p className="text-red-500 dark:text-red-400 text-xs mt-2">{inputError}</p>}
      </div>
    )
  }

  return (
    <div className={`bg-white dark:bg-zinc-900 border rounded-2xl p-5 ${isOver ? 'border-red-400 dark:border-red-500/50' : 'border-zinc-200 dark:border-zinc-800'}`}>
      <div className="flex items-center justify-between mb-3">
        <div>
          <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
            Monthly Budget
            {isOver && (
              <span className="ml-2 text-xs font-semibold text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-500/10 px-2 py-0.5 rounded-full">
                Over budget!
              </span>
            )}
          </p>
          <p className="text-xs text-zinc-500 mt-0.5">
            {formatCurrency(currentMonthExpenses)} spent of {formatCurrency(monthlyBudget!)} this month
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className={`text-lg font-bold tabular-nums ${isOver ? 'text-red-600 dark:text-red-400' : 'text-zinc-800 dark:text-zinc-100'}`}>
            {isOver
              ? `+${formatCurrency(currentMonthExpenses - monthlyBudget!)}`
              : `${Math.round((currentMonthExpenses / monthlyBudget!) * 100)}%`}
          </span>
          <button
            onClick={startEditing}
            className="text-zinc-400 dark:text-zinc-600 hover:text-zinc-600 dark:hover:text-zinc-400 transition-colors text-xs px-2 py-1 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800"
            aria-label="Edit budget"
          >
            Edit
          </button>
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-3 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ${
            isOver ? 'bg-red-500' : percent >= 80 ? 'bg-amber-500' : 'bg-emerald-500'
          }`}
          style={{ width: `${percent}%` }}
        />
      </div>

      {/* Labels */}
      <div className="flex justify-between mt-1.5">
        <span className="text-xs text-zinc-400 dark:text-zinc-600">EGP 0</span>
        <span className="text-xs text-zinc-400 dark:text-zinc-600">{formatCurrency(monthlyBudget!)}</span>
      </div>
    </div>
  )
}
