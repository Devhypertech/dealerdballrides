import { Card, CardContent, CardHeader } from '../components/ui'

const inventorySummary = [
  { label: 'In stock', value: '412', meta: 'Ready for sale' },
  { label: 'Low inventory', value: '37', meta: 'Under reorder threshold' },
  { label: 'New listings', value: '58', meta: 'Last 7 days' },
]

export function InventoryPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Inventory</h1>
        <p className="mt-1 text-sm text-muted">Manage listings, availability, and pricing signals.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {inventorySummary.map((item) => (
          <Card key={item.label}>
            <CardContent className="p-4">
              <p className="text-sm font-medium text-muted">{item.label}</p>
              <p className="mt-1 text-2xl font-semibold tracking-tight">{item.value}</p>
              <p className="mt-1 text-sm text-muted">{item.meta}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <h2 className="text-base font-semibold">Listings (placeholder)</h2>
          <p className="mt-1 text-sm text-muted">Table wiring can be added next.</p>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border border-border bg-background/30 p-4 text-sm text-muted">
            Add your Figma-matched inventory table here.
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

