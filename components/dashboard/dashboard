'use client'

import { useMemo, useState } from 'react'
import {
  SEED_GOALS,
  SEED_TRANSACTIONS,
  STARTING_BALANCE,
  type Goal,
  type Transaction,
} from '@/lib/finance'
import { DashboardHeader } from './header'
import { BalanceCard } from './balance-card'
import { GoalsPanel } from './goals-panel'
import { SpendingBreakdown } from './spending-breakdown'
import { TransactionsPanel } from './transactions-panel'

export function Dashboard() {
  const [balance, setBalance] = useState(STARTING_BALANCE)
  const [goals, setGoals] = useState<Goal[]>(SEED_GOALS)
  const [transactions, setTransactions] = useState<Transaction[]>(SEED_TRANSACTIONS)

  const totals = useMemo(() => {
    let earned = 0
    let spent = 0
    for (const t of transactions) {
      if (t.type === 'income') earned += t.amount
      else spent += t.amount
    }
    const stashed = goals.reduce((sum, g) => sum + g.saved, 0)
    return { earned, spent, stashed }
  }, [transactions, goals])

  function addTransaction(t: Omit<Transaction, 'id'>) {
    setTransactions((prev) => [{ ...t, id: crypto.randomUUID() }, ...prev])
    setBalance((b) => (t.type === 'income' ? b + t.amount : b - t.amount))
  }

  function contribute(goalId: string, amount: number) {
    if (amount <= 0 || amount > balance) return
    setGoals((prev) =>
      prev.map((g) => {
        if (g.id !== goalId) return g
        const room = g.target - g.saved
        return { ...g, saved: g.saved + Math.min(amount, room) }
      }),
    )
    const goal = goals.find((g) => g.id === goalId)
    const applied = goal ? Math.min(amount, goal.target - goal.saved) : 0
    setBalance((b) => b - applied)
  }

  function addGoal(goal: Omit<Goal, 'id' | 'saved'>) {
    setGoals((prev) => [...prev, { ...goal, id: crypto.randomUUID(), saved: 0 }])
  }

  return (
    <div className="min-h-dvh">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-6 md:px-8 md:py-10">
        <DashboardHeader name="Maya" />
        <main className="grid gap-6 lg:grid-cols-5">
          <div className="flex flex-col gap-6 lg:col-span-3">
            <BalanceCard
              balance={balance}
              earned={totals.earned}
              spent={totals.spent}
              stashed={totals.stashed}
            />
            <GoalsPanel goals={goals} balance={balance} onContribute={contribute} onAddGoal={addGoal} />
          </div>
          <div className="flex flex-col gap-6 lg:col-span-2">
            <SpendingBreakdown transactions={transactions} />
            <TransactionsPanel transactions={transactions} onAdd={addTransaction} />
          </div>
        </main>
      </div>
    </div>
  )
}
