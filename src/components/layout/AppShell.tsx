import { useState } from 'react'
import Header from './Header'
import Dashboard from '../dashboard/Dashboard'
import AddTransactionModal from '../modals/AddTransactionModal'

export default function AppShell() {
  const [showAddModal, setShowAddModal] = useState(false)

  return (
    <div className="min-h-screen">
      <Header onAddTransaction={() => setShowAddModal(true)} />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <Dashboard />
      </main>
      <AddTransactionModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
      />
    </div>
  )
}
