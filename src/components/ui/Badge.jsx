import { cn } from '../../utils/cn'

const variants = {
  neutral: 'bg-muted/20 text-foreground border border-border',
  success: 'bg-emerald-500/15 text-emerald-200 border border-emerald-500/30',
  warning: 'bg-amber-500/15 text-amber-200 border border-amber-500/30',
  danger: 'bg-rose-500/15 text-rose-200 border border-rose-500/30',
  primary: 'bg-primary/15 text-primary border border-primary/30',
}

export function Badge({ variant = 'neutral', className, ...props }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
        variants[variant] ?? variants.neutral,
        className,
      )}
      {...props}
    />
  )
}

