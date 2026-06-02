import { useState, useMemo } from 'react'
import { useBudget } from '../../context/BudgetContext'
import TransactionRow from '../transaction/TransactionRow'
import AddTransactionModal from '../modals/AddTransactionModal'
import type { Transaction } from '../../types/transaction'

function formatGroupDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-EG', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  })
}

export default function TransactionList() {
  const { transactions, deleteTransaction } = useBudget()
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null)

  const grouped = useMemo(() => {
    const sorted = [...transactions].sort((a, b) =>
      b.date.localeCompare(a.date)
    )
    const map = new Map<string, Transaction[]>()
    for (const t of sorted) {
      const group = map.get(t.date) ?? []
      group.push(t)
      map.set(t.date, group)
    }
    return Array.from(map.entries())
  }, [transactions])

  if (transactions.length === 0) {
    return (
      <div className="bg-white dark:bg-zinc-900 border border-dashed border-zinc-300 dark:border-zinc-700 rounded-2xl p-8 flex flex-col items-center justify-center text-center min-h-[200px]">
        <p className="text-3xl mb-3">💸</p>
        <p className="text-zinc-500 dark:text-zinc-400 text-sm font-medium">No transactions yet</p>
        <p className="text-zinc-400 dark:text-zinc-600 text-xs mt-1">Hit "Add Transaction" to get started</p>
      </div>
    )
  }

  return (
    <>
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5">
        <h3 className="text-sm font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wide mb-3">
          Transactions
        </h3>
        <div className="space-y-1 max-h-[480px] overflow-y-auto -mx-1">
          {grouped.map(([date, txns]) => (
            <div key={date}>
              <p className="text-xs text-zinc-400 dark:text-zinc-600 font-medium px-4 py-1.5 sticky top-0 bg-white dark:bg-zinc-900">
                {formatGroupDate(date)}
              </p>
              {txns.map((t) => (
                <TransactionRow
                  key={t.id}
                  transaction={t}
                  onEdit={() => setEditingTransaction(t)}
                  onDelete={() => deleteTransaction(t.id)}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
      <AddTransactionModal
        isOpen={editingTransaction !== null}
        editingTransaction={editingTransaction}
        onClose={() => setEditingTransaction(null)}
      />
    </>
  )
}
