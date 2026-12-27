'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import type { Goal } from '@/lib/finance'

export const fieldClass =
  'h-10 w-full rounded-xl border border-input bg-secondary px-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary'

export function NewGoalForm({ onSubmit }: { onSubmit: (goal: Omit<Goal, 'id' | 'saved'>) => void }) {
  const [name, setName] = useState('')
  const [target, setTarget] = useState('')
  const [due, setDue] = useState('')

  const targetNum = Number(target)
  const valid = name.trim().length > 0 && targetNum > 0 && due.length > 0

  return (
    <form
      className="grid gap-3 rounded-3xl bg-card p-5 sm:grid-cols-[2fr_1fr_1fr_auto] sm:items-end"
      onSubmit={(e) => {
        e.preventDefault()
        if (!valid) return
        onSubmit({ name: name.trim().slice(0, 60), target: Math.round(targetNum * 100) / 100, due })
      }}
    >
      <label className="flex flex-col gap-1.5 text-xs text-muted-foreground">
        What are you saving for?
        <input
          className={fieldClass}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. New sneakers"
          maxLength={60}
          required
        />
      </label>
      <label className="flex flex-col gap-1.5 text-xs text-muted-foreground">
        Target ($)
        <input
          className={fieldClass}
          type="number"
          inputMode="decimal"
          min="1"
          step="0.01"
          value={target}
          onChange={(e) => setTarget(e.target.value)}
          placeholder="120"
          required
        />
      </label>
      <label className="flex flex-col gap-1.5 text-xs text-muted-foreground">
        Target date
        <input
          className={fieldClass}
          type="date"
          min="2026-12-28"
          value={due}
          onChange={(e) => setDue(e.target.value)}
          required
        />
      </label>
      <Button type="submit" disabled={!valid} className="h-10 rounded-xl px-4">
        Add goal
      </Button>
    </form>
  )
}
