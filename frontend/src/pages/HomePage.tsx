import { useQuery } from '@tanstack/react-query'
import type { Site } from '@/api/types'

export function HomePage() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['sites'],
    queryFn: async () => {
      const res = await fetch('/api/sites')
      if (!res.ok) throw new Error('Failed')
      return (await res.json()) as Site[]
    },
  })

  return (
    <div className="min-h-screen p-12 max-w-3xl">
      <h1 className="text-2xl font-semibold mb-2">Maintenance Operator Console</h1>
      <p className="text-muted-foreground mb-6">
        Starter ready. Replace this page with your work-orders library — see{' '}
        <code className="px-1 py-0.5 bg-muted rounded">BRIEF.md</code>.
      </p>
      <h2 className="text-sm font-medium mb-2">Sanity check — sites:</h2>
      {isLoading && <div className="text-sm text-muted-foreground">Loading…</div>}
      {isError && <div className="text-sm text-destructive">Failed to load.</div>}
      {data && (
        <ul className="text-sm space-y-1">
          {data.map((s) => (
            <li key={s.id}>
              <span className="font-medium">{s.name}</span>{' '}
              <span className="text-muted-foreground">— {s.address}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
