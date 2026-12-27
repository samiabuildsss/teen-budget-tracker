'use client'

import { useState } from 'react'
import { Plus, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { Goal } from '@/lib/finance'
import { GoalCard } from './goal-card'
import { NewGoalForm } from './new-goal-form'

type Props = {
  goals: Goal[]
  balance: number
  onContribute: (goalId: string, amount: number) => void
  onAddGoal: (goal: Omit<Goal, 'id' | 'saved'>) => void
}

export function GoalsPanel({ goals, balance, onContribute, onAddGoal }: Props) {
  const [showForm, setShowForm] = useState(false)

  return (
    <section aria-labelledby="goals-heading" className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 id="goals-heading" className="font-display text-xl font-semibold tracking-tight">
          Savings goals
        </h2>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => setShowForm((v) => !v)}
          aria-expanded={showForm}
        >
          {showForm ? <X aria-hidden="true" /> : <Plus aria-hidden="true" />}
          {showForm ? 'Cancel' : 'New goal'}
        </Button>
      </div>

      {showForm && (
        <NewGoalForm
          onSubmit={(goal) => {
            onAddGoal(goal)
            setShowForm(false)
          }}
        />
      )}

      <ul className="grid gap-4 sm:grid-cols-2">
        {goals.map((goal) => (
          <li key={goal.id}>
            <GoalCard goal={goal} balance={balance} onContribute={onContribute} />
          </li>
        ))}
      </ul>
    </section>
  )
}
