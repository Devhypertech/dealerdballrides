import { NavLink } from 'react-router-dom'
import { lucideIconMap } from '../utils/lucideIconMap'
import { cn } from '../utils/cn'
import { Button } from '../components/ui/Button'

function SidebarNavItem({ to, label, icon }) {
  const Icon = lucideIconMap[icon] ?? lucideIconMap.grid
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        cn(
          'group flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
          isActive
            ? 'bg-muted/30 text-foreground'
            : 'text-muted hover:bg-muted/20 hover:text-foreground',
        )
      }
    >
      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span className="truncate">{label}</span>
    </NavLink>
  )
}

export function Sidebar({
  navItems,
  isMobileOpen,
  onCloseMobile,
  onOpenMobile,
  brandLabel = 'Dealer Dashboard',
}) {
  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden w-72 shrink-0 border-r border-border bg-card md:flex md:flex-col">
        <div className="flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary/15 text-primary border border-primary/30">
              <span className="text-sm font-semibold" aria-hidden="true">
                DB
              </span>
            </div>
            <div className="leading-tight">
              <p className="text-sm font-semibold text-foreground">{brandLabel}</p>
              <p className="text-xs text-muted">Operations & Analytics</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-3 pb-4" aria-label="Primary">
          <ul className="space-y-1">
            {navItems.map((item) => (
              <li key={item.to}>
                <SidebarNavItem to={item.to} label={item.label} icon={item.icon} />
              </li>
            ))}
          </ul>
        </nav>

        <div className="px-4 pb-5">
          <div className="rounded-lg border border-border bg-background/30 p-3">
            <p className="text-xs font-medium text-muted">System status</p>
            <p className="mt-1 text-sm font-semibold">All services operational</p>
            <p className="mt-1 text-xs text-muted">Updated just now</p>
          </div>
        </div>
      </aside>

      {/* Mobile sidebar (off-canvas) */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 w-72 transform border-r border-border bg-card transition-transform duration-200 ease-out md:hidden',
          isMobileOpen ? 'translate-x-0' : '-translate-x-full',
        )}
        aria-label="Mobile navigation"
        aria-hidden={!isMobileOpen}
      >
        <div className="flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary/15 text-primary border border-primary/30">
              <span className="text-sm font-semibold" aria-hidden="true">
                DB
              </span>
            </div>
            <div className="leading-tight">
              <p className="text-sm font-semibold text-foreground">{brandLabel}</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" aria-label="Close navigation" onClick={onCloseMobile}>
            <span aria-hidden="true">X</span>
          </Button>
        </div>

        <nav className="flex-1 px-3 pb-4" aria-label="Primary">
          <ul className="space-y-1">
            {navItems.map((item) => (
              <li key={item.to}>
                <SidebarNavItem to={item.to} label={item.label} icon={item.icon} />
              </li>
            ))}
          </ul>
        </nav>

        <div className="px-4 pb-5">
          <Button variant="secondary" className="w-full" onClick={onOpenMobile} aria-label="Open filters">
            Filters
          </Button>
        </div>
      </aside>

      {/* Mobile overlay */}
      {isMobileOpen ? (
        <button
          type="button"
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
          aria-label="Close navigation overlay"
          onClick={onCloseMobile}
        />
      ) : null}
    </>
  )
}

