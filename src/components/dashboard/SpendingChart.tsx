import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import { useBudget } from '../../context/BudgetContext'
import { useTheme } from '../../context/ThemeContext'
import { formatCurrency } from '../../lib/format'

export default function SpendingChart() {
  const { categoryBreakdown } = useBudget()
  const { theme } = useTheme()

  const isDark = theme === 'dark'

  const tooltipStyle = isDark
    ? { background: '#18181b', border: '1px solid #3f3f46', borderRadius: '12px', color: '#e4e4e7' }
    : { background: '#ffffff', border: '1px solid #e4e4e7', borderRadius: '12px', color: '#18181b' }

  const legendColor = isDark ? '#a1a1aa' : '#71717a'

  if (categoryBreakdown.length === 0) {
    return (
      <div className="bg-white dark:bg-zinc-900 border border-dashed border-zinc-300 dark:border-zinc-700 rounded-2xl p-8 flex flex-col items-center justify-center text-center min-h-[280px]">
        <p className="text-3xl mb-3">📊</p>
        <p className="text-zinc-500 dark:text-zinc-400 text-sm font-medium">No expenses recorded yet</p>
        <p className="text-zinc-400 dark:text-zinc-600 text-xs mt-1">Add an expense to see spending by category</p>
      </div>
    )
  }

  return (
    <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5">
      <h3 className="text-sm font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wide mb-4">
        Spending by Category
      </h3>
      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Pie
            data={categoryBreakdown}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={100}
            paddingAngle={3}
          >
            {categoryBreakdown.map((entry) => (
              <Cell key={entry.name} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            formatter={(value) => formatCurrency(Number(value))}
            contentStyle={tooltipStyle}
            labelStyle={{ color: tooltipStyle.color, fontWeight: 600 }}
          />
          <Legend
            wrapperStyle={{ color: legendColor, fontSize: 12, paddingTop: 8 }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}
