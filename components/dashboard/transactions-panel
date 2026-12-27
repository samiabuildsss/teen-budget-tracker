'use client'

import { useState } from 'react'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  EXPENSE_CATEGORIES,
  INCOME_SOURCES,
  formatDate,
  formatMoney,
  type Transaction,
} from '@/lib/finance'
import { fieldClass } from './new-goal-form'
import { cn } from '@/lib/utils'

type Props = {
  transactions: Transaction[]
  onAdd: (t: Omit<Transaction, 'id'>) => void
}

export function TransactionsPanel({ transactions, onAdd }: Props) {
  const [type, setType] = useState<Transaction['type']>('expense')
  const [label, setLabel] = useState('')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState<string>(EXPENSE_CATEGORIES[0])

  const options = type === 'expense' ? EXPENSE_CATEGORIES : INCOME_SOURCES
  const amountNum = Number(amount)
  const valid = label.trim().length > 0 && amountNum > 0 && amountNum < 100000

  function switchType(next: Transaction['type']) {
    setType(next)
    setCategory(next === 'expense' ? EXPENSE_CATEGORIES[0] : INCOME_SOURCES[0])
  }

  return (
    <section aria-labelledby="activity-heading" className="flex flex-col gap-5 rounded-3xl bg-card p-6">
      <h2 id="activity-heading" className="font-display text-xl font-semibold tracking-tight">
        Activity
      </h2>

      <form
        className="flex flex-col gap-3"
        onSubmit={(e) => {
          e.preventDefault()
          if (!valid) return
          onAdd({
            label: label.trim().slice(0, 60),
            amount: Math.round(amountNum * 100) / 100,
            type,
            category: category as Transaction['category'],
            date: '2026-12-27',
          })
          setLabel('')
          setAmount('')
        }}
      >
        <div className="grid grid-cols-2 gap-1 rounded-xl bg-secondary p-1" role="radiogroup" aria-label="Transaction type">
          {(['expense', 'income'] as const).map((t) => (
            <button
              key={t}
              type="button"
              role="radio"
              aria-checked={type === t}
              onClick={() => switchType(t)}
              className={cn(
                'rounded-lg py-1.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-primary',
                type === t ? 'bg-card text-foreground' : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {t === 'expense' ? 'Spent' : 'Earned'}
            </button>
          ))}
        </div>
        <label className="sr-only" htmlFor="tx-label">
          Description
        </label>
        <input
          id="tx-label"
          className={fieldClass}
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          placeholder={type === 'expense' ? 'What did you buy?' : 'Where did it come from?'}
          maxLength={60}
        />
        <div className="grid grid-cols-2 gap-3">
          <label className="sr-only" htmlFor="tx-amount">
            Amount in dollars
          </label>
          <input
            id="tx-amount"
            className={fieldClass}
            type="number"
            inputMode="decimal"
            min="0.01"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="$0.00"
          />
          <label className="sr-only" htmlFor="tx-category">
            Category
          </label>
          <select
            id="tx-category"
            className={fieldClass}
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {options.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </div>
        <Button type="submit" disabled={!valid} className="h-10 rounded-xl">
          {type === 'expense' ? 'Log spending' : 'Log earnings'}
        </Button>
      </form>

      <ul className="flex flex-col divide-y divide-border" aria-label="Recent transactions">
        {transactions.slice(0, 7).map((t) => {
          const income = t.type === 'income'
          return (
            <li key={t.id} className="flex items-center gap-3 py-3">
              <div
                className={cn(
                  'flex size-9 shrink-0 items-center justify-center rounded-xl bg-secondary',
                  income ? 'text-accent' : 'text-muted-foreground',
                )}
              >
                {income ? (
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                ) : (
                  <ArrowDownRight className="size-4" aria-hidden="true" />
                )}
              </div>
              <div className="flex min-w-0 flex-1 flex-col">
                <span className="truncate text-sm font-medium">{t.label}</span>
                <span className="text-xs text-muted-foreground">{`${t.category} · ${formatDate(t.date)}`}</span>
              </div>
              <span className={cn('text-sm font-semibold tabular-nums', income && 'text-accent')}>
                {`${income ? '+' : '−'}${formatMoney(t.amount)}`}
              </span>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
