export function cn(...inputs) {
  return inputs
    .flatMap((v) => (Array.isArray(v) ? v : [v]))
    .filter(Boolean)
    .join(' ')
}

