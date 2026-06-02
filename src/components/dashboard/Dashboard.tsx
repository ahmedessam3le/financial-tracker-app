import SummaryCards from './SummaryCards'
import BudgetProgress from './BudgetProgress'
import SpendingChart from './SpendingChart'
import TransactionList from './TransactionList'

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <SummaryCards />
      <BudgetProgress />
      <div className="grid grid-cols-1 md:grid-cols-[1fr_1.5fr] gap-6">
        <SpendingChart />
        <TransactionList />
      </div>
    </div>
  )
}
