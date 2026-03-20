import { Button } from '../../components/ui'

export function DashboardOverviewHeader() {
  return (
    <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Dealer Dashboard</h1>
        <p className="mt-1 text-sm text-muted">
          Monitor vehicle inventory, sales performance, and daily dealership activity.
        </p>
      </div>
      <div className="flex gap-2">
        <Button variant="outline">Export report</Button>
        <Button variant="secondary">Refresh</Button>
      </div>
    </div>
  )
}

