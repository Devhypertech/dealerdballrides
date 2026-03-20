import { cn } from '../../utils/cn'

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  type = 'button',
  ...props
}) {
  const variants = {
    primary:
      'bg-primary text-primary-foreground hover:opacity-90 border border-transparent',
    secondary:
      'bg-card text-foreground hover:bg-muted/20 border border-border',
    outline:
      'bg-transparent text-foreground hover:bg-muted/20 border border-border',
    ghost: 'bg-transparent text-foreground hover:bg-muted/20 border border-transparent',
  }

  const sizes = {
    sm: 'h-9 px-3 text-sm rounded-md',
    md: 'h-10 px-4 text-sm rounded-md',
    lg: 'h-11 px-5 text-base rounded-md',
  }

  return (
    <button
      type={type}
      className={cn(
        'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none',
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    />
  )
}

