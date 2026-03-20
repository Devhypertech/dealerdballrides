import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { lucideIconMap } from '../utils/lucideIconMap'

export function Topbar({ onOpenSidebar }) {
  const MenuIcon = lucideIconMap.menu
  const BellIcon = lucideIconMap.bell

  return (
    <header className="flex items-center justify-between gap-4 border-b border-border bg-card/40 px-4 py-3 md:px-6">
      <div className="flex items-center gap-3">
        <Button
          variant="outline"
          size="md"
          className="md:hidden"
          onClick={onOpenSidebar}
          aria-label="Open navigation"
        >
          <MenuIcon className="h-4 w-4" aria-hidden="true" />
        </Button>
        <div className="hidden sm:block">
          <p className="text-xs font-medium text-muted">Dealer Operations</p>
          <p className="text-sm font-semibold text-foreground">Overview</p>
        </div>
      </div>

      <div className="flex flex-1 items-center justify-end gap-3">
        <div className="hidden w-full max-w-md lg:block">
          <Input
            type="search"
            placeholder="Search vehicles, leads, VIN..."
            aria-label="Search"
            className="w-full"
          />
        </div>

        <Button variant="ghost" size="md" aria-label="Notifications">
          <BellIcon className="h-5 w-5" aria-hidden="true" />
        </Button>

        <div className="hidden items-center gap-3 rounded-md border border-border bg-background/30 px-3 py-2 sm:flex">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/15 text-primary border border-primary/30">
            <span className="text-sm font-semibold" aria-hidden="true">
              AJ
            </span>
          </div>
          <div className="leading-tight">
            <p className="text-sm font-semibold">Avery Johnson</p>
            <p className="text-xs text-muted">Admin</p>
          </div>
        </div>
      </div>
    </header>
  )
}

