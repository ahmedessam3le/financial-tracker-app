import type { Transaction } from '../../types/transaction'
import { formatCurrency } from '../../lib/format'
import { CATEGORY_COLORS } from '../../constants/categories'

interface TransactionRowProps {
  transaction: Transaction
  onEdit: () => void
  onDelete: () => void
}

export default function TransactionRow({ transaction, onEdit, onDelete }: TransactionRowProps) {
  const { type, amount, category, description, date } = transaction
  const color = CATEGORY_COLORS[category] ?? '#71717a'

  const formattedDate = new Date(date).toLocaleDateString('en-EG', {
    month: 'short',
    day: 'numeric',
  })

  return (
    <div className="group flex items-center gap-3 py-3 px-4 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800/50 transition-colors">
      {/* Category dot */}
      <span
        className="w-2.5 h-2.5 rounded-full flex-shrink-0"
        style={{ backgroundColor: color }}
      />

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200 truncate">
          {description || category}
        </p>
        <p className="text-xs text-zinc-500 mt-0.5">
          {category} · {formattedDate}
        </p>
      </div>

      {/* Amount */}
      <span
        className={`text-sm font-semibold tabular-nums flex-shrink-0 ${
          type === 'income'
            ? 'text-emerald-600 dark:text-emerald-400'
            : 'text-red-600 dark:text-red-400'
        }`}
      >
        {type === 'income' ? '+' : '-'}{formatCurrency(amount)}
      </span>

      {/* Edit */}
      <button
        onClick={onEdit}
        className="opacity-0 group-hover:opacity-100 ml-1 text-zinc-400 dark:text-zinc-600 hover:text-zinc-600 dark:hover:text-zinc-400 transition-all text-xs px-1.5 py-0.5 rounded flex-shrink-0"
        aria-label="Edit transaction"
      >
        Edit
      </button>

      {/* Delete */}
      <button
        onClick={onDelete}
        className="opacity-0 group-hover:opacity-100 text-zinc-400 dark:text-zinc-600 hover:text-red-500 dark:hover:text-red-400 transition-all text-lg leading-none flex-shrink-0"
        aria-label="Delete transaction"
      >
        ×
      </button>
    </div>
  )
}
