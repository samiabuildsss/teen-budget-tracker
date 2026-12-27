import { ArrowDownRight, ArrowUpRight, Lock } from 'lucide-react'
import { formatMoney } from '@/lib/finance'

type Props = {
  balance: number
  earned: number
  spent: number
  stashed: number
}

export function BalanceCard({ balance, earned, spent, stashed }: Props) {
  const total = balance + stashed
  const stashedPct = total > 0 ? Math.round((stashed / total) * 100) : 0

  return (
    <section
      aria-labelledby="balance-heading"
      className="flex flex-col gap-6 rounded-3xl bg-card p-6 md:p-8"
    >
      <div className="flex flex-col gap-2">
        <h2 id="balance-heading" className="text-sm font-medium text-muted-foreground">
          Free to spend
        </h2>
        <p className="font-display text-5xl font-bold tracking-tight md:text-6xl">{formatMoney(balance)}</p>
        <p className="text-sm text-muted-foreground">
          {'Plus '}
          <span className="font-medium text-primary">{formatMoney(stashed)}</span>
          {' locked away in your goals.'}
        </p>
      </div>

      <div className="flex flex-col gap-2">
        <div
          className="flex h-3 w-full overflow-hidden rounded-full bg-secondary"
          role="img"
          aria-label={`${stashedPct}% of your money is saved in goals`}
        >
          <div className="h-full bg-primary transition-all duration-500" style={{ width: `${stashedPct}%` }} />
        </div>
        <div className="flex justify-between text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Lock className="size-3" aria-hidden="true" />
            {`${stashedPct}% saved`}
          </span>
          <span>{`${100 - stashedPct}% spendable`}</span>
        </div>
      </div>

      <dl className="grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-1 rounded-2xl bg-secondary p-4">
          <dt className="flex items-center gap-1 text-xs text-muted-foreground">
            <ArrowUpRight className="size-3.5 text-accent" aria-hidden="true" />
            Money in this month
          </dt>
          <dd className="font-display text-xl font-semibold">{formatMoney(earned)}</dd>
        </div>
        <div className="flex flex-col gap-1 rounded-2xl bg-secondary p-4">
          <dt className="flex items-center gap-1 text-xs text-muted-foreground">
            <ArrowDownRight className="size-3.5 text-destructive" aria-hidden="true" />
            Money out this month
          </dt>
          <dd className="font-display text-xl font-semibold">{formatMoney(spent)}</dd>
        </div>
      </dl>
    </section>
  )
}
