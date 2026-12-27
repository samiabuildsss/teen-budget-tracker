import { EXPENSE_CATEGORIES, MONTHLY_BUDGET, formatMoney, type Category, type Transaction } from '@/lib/finance'

export function SpendingBreakdown({ transactions }: { transactions: Transaction[] }) {
  const spentBy = Object.fromEntries(EXPENSE_CATEGORIES.map((c) => [c, 0])) as Record<Category, number>
  for (const t of transactions) {
    if (t.type === 'expense') spentBy[t.category as Category] += t.amount
  }

  const totalBudget = Object.values(MONTHLY_BUDGET).reduce((a, b) => a + b, 0)
  const totalSpent = Object.values(spentBy).reduce((a, b) => a + b, 0)

  return (
    <section aria-labelledby="spending-heading" className="flex flex-col gap-5 rounded-3xl bg-card p-6">
      <div className="flex items-end justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h2 id="spending-heading" className="font-display text-xl font-semibold tracking-tight">
            Spending vs budget
          </h2>
          <p className="text-sm text-muted-foreground">
            {`${formatMoney(totalSpent)} of ${formatMoney(totalBudget)} used`}
          </p>
        </div>
        <span className="text-sm font-medium text-accent">{`${formatMoney(Math.max(0, totalBudget - totalSpent))} left`}</span>
      </div>

      <ul className="flex flex-col gap-4">
        {EXPENSE_CATEGORIES.map((category) => {
          const spent = spentBy[category]
          const budget = MONTHLY_BUDGET[category]
          const pct = Math.min(100, (spent / budget) * 100)
          const over = spent > budget
          return (
            <li key={category} className="flex flex-col gap-1.5">
              <div className="flex justify-between text-sm">
                <span>{category}</span>
                <span className={over ? 'font-medium text-destructive' : 'text-muted-foreground'}>
                  {`${formatMoney(spent)} / ${formatMoney(budget)}`}
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-secondary" aria-hidden="true">
                <div
                  className={over ? 'h-full rounded-full bg-destructive' : 'h-full rounded-full bg-accent'}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
