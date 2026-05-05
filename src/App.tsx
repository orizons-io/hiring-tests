import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function App() {
  return (
    <div className="min-h-screen p-12">
      <h1 className="text-2xl font-semibold mb-6">Orizons Maintenance Console</h1>
      <div className="flex gap-3 items-center">
        <Button>Primary action</Button>
        <Button variant="outline">Secondary</Button>
        <Badge>Status</Badge>
      </div>
    </div>
  )
}
