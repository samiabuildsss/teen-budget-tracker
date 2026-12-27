import { Check } from 'lucide-react'
import { formatDate, formatMoney, type Goal } from '@/lib/finance'

type Props = {
  goal: Goal
  balance: number
  onContribute: (goalId: string, amount: number) => void
}

const QUICK_AMOUNTS = [5, 10, 20]

function weeksUntil(iso: string) {
  const ms = new Date(`${iso}T12:00:00`).getTime() - new Date('2026-12-27T12:00:00').getTime()
  return Math.max(1, Math.ceil(ms / (1000 * 60 * 60 * 24 * 7)))
}

export function GoalCard({ goal, balance, onContribute }: Props) {
  const pct = Math.min(100, Math.round((goal.saved / goal.target) * 100))
  const remaining = Math.max(0, goal.target - goal.saved)
  const complete = remaining === 0
  const perWeek = remaining / weeksUntil(goal.due)

  return (
    <article className="flex h-full flex-col gap-4 rounded-3xl bg-card p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-0.5">
          <h3 className="text-pretty font-medium leading-snug">{goal.name}</h3>
          <p className="text-xs text-muted-foreground">{`By ${formatDate(goal.due)}`}</p>
        </div>
        <span
          className={
            complete
              ? 'flex items-center gap-1 rounded-full bg-primary px-2.5 py-1 text-xs font-semibold text-primary-foreground'
              : 'rounded-full bg-secondary px-2.5 py-1 text-xs font-semibold'
          }
        >
          {complete && <Check className="size-3" aria-hidden="true" />}
          {`${pct}%`}
        </span>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-baseline gap-1.5">
          <span className="font-display text-2xl font-bold tracking-tight">{formatMoney(goal.saved)}</span>
          <span className="text-sm text-muted-foreground">{`of ${formatMoney(goal.target)}`}</span>
        </div>
        <div
          className="h-2 w-full overflow-hidden rounded-full bg-secondary"
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`${goal.name} progress`}
        >
          <div className="h-full rounded-full bg-primary transition-all duration-500" style={{ width: `${pct}%` }} />
        </div>
        <p className="text-xs leading-relaxed text-muted-foreground">
          {complete
            ? 'Goal reached. Treat yourself!'
            : `Save about ${formatMoney(perWeek)}/week to hit it on time.`}
        </p>
      </div>

      {!complete && (
        <div className="mt-auto flex gap-2" role="group" aria-label={`Add money to ${goal.name}`}>
          {QUICK_AMOUNTS.map((amount) => {
            const disabled = amount > balance
            return (
              <button
                key={amount}
                type="button"
                disabled={disabled}
                onClick={() => onContribute(goal.id, amount)}
                className="flex-1 rounded-xl border border-border py-2 text-sm font-medium transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-border disabled:hover:text-foreground"
              >
                {`+$${amount}`}
              </button>
            )
          })}
        </div>
      )}
    </article>
  )
}
