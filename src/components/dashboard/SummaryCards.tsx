import { useBudget } from '../../context/BudgetContext'
import { formatCurrency } from '../../lib/format'

export default function SummaryCards() {
  const { summary } = useBudget()
  const { totalIncome, totalExpenses, balance } = summary

  const balanceColor =
    balance > 0
      ? 'text-emerald-600 dark:text-emerald-400'
      : balance < 0
        ? 'text-red-600 dark:text-red-400'
        : 'text-zinc-600 dark:text-zinc-300'

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5">
        <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wide">Total Income</p>
        <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">{formatCurrency(totalIncome)}</p>
      </div>
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5">
        <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wide">Total Expenses</p>
        <p className="text-2xl font-bold text-red-600 dark:text-red-400 mt-1">{formatCurrency(totalExpenses)}</p>
      </div>
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5">
        <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wide">Balance</p>
        <p className={`text-2xl font-bold mt-1 ${balanceColor}`}>{formatCurrency(balance)}</p>
      </div>
    </div>
  )
}
