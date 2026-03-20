export function PlaceholderPage({ title }) {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/80 p-8">
      <h1 className="text-2xl font-bold text-white">{title}</h1>
      <p className="mt-2 text-sm text-zinc-400">
        This section is scaffolded and ready for pixel-accurate buildout.
      </p>
    </div>
  )
}

