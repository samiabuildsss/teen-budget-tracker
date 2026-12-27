import { PiggyBank } from 'lucide-react'

export function DashboardHeader({ name }: { name: string }) {
  return (
    <header className="flex items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <div className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
          <PiggyBank className="size-5" aria-hidden="true" />
        </div>
        <div className="flex flex-col">
          <span className="font-display text-lg font-bold leading-tight tracking-tight">Stash</span>
          <span className="text-sm text-muted-foreground">December 2026</span>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <p className="hidden text-sm text-muted-foreground sm:block">
          {'Hey '}
          <span className="font-medium text-foreground">{name}</span>
          {', nice work this week.'}
        </p>
        <div
          className="flex size-10 items-center justify-center rounded-full bg-secondary font-display text-sm font-semibold"
          aria-label={`${name}'s profile`}
          role="img"
        >
          {name.slice(0, 1)}
        </div>
      </div>
    </header>
  )
}
