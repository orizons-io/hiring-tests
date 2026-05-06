import { http, HttpResponse, delay } from 'msw'
import { SITES, EQUIPMENT, WORK_ORDERS } from './seed'
import type { WorkOrder, WorkOrderFilters } from '@/api/types'

const ARTIFICIAL_LATENCY_MS_MIN = 200
const ARTIFICIAL_LATENCY_MS_MAX = 600
const ERROR_RATE = 0.05

let workOrders: WorkOrder[] = [...WORK_ORDERS]
let nextId = workOrders.length + 1

async function withRealism() {
  const ms =
    ARTIFICIAL_LATENCY_MS_MIN +
    Math.random() * (ARTIFICIAL_LATENCY_MS_MAX - ARTIFICIAL_LATENCY_MS_MIN)
  await delay(ms)
  if (Math.random() < ERROR_RATE) {
    return HttpResponse.json({ error: 'Transient backend error' }, { status: 503 })
  }
  return null
}

function paginate<T>(items: T[], page: number, pageSize: number) {
  const start = (page - 1) * pageSize
  return {
    items: items.slice(start, start + pageSize),
    total: items.length,
    page,
    page_size: pageSize,
  }
}

export const handlers = [
  http.get('/api/sites', async () => {
    const err = await withRealism()
    if (err) return err
    return HttpResponse.json(SITES)
  }),

  http.get('/api/equipment', async ({ request }) => {
    const err = await withRealism()
    if (err) return err
    const url = new URL(request.url)
    const siteId = url.searchParams.get('site_id')
    const filtered = siteId ? EQUIPMENT.filter((e) => e.site_id === siteId) : EQUIPMENT
    return HttpResponse.json(filtered)
  }),

  http.get('/api/work-orders', async ({ request }) => {
    const err = await withRealism()
    if (err) return err
    const url = new URL(request.url)
    const f: WorkOrderFilters = {
      status: (url.searchParams.get('status') as WorkOrderFilters['status']) ?? undefined,
      priority: (url.searchParams.get('priority') as WorkOrderFilters['priority']) ?? undefined,
      site_id: url.searchParams.get('site_id') ?? undefined,
      equipment_id: url.searchParams.get('equipment_id') ?? undefined,
      search: url.searchParams.get('search') ?? undefined,
      page: Number(url.searchParams.get('page') ?? 1),
      page_size: Number(url.searchParams.get('page_size') ?? 20),
      sort: (url.searchParams.get('sort') as WorkOrderFilters['sort']) ?? '-scheduled_date',
    }

    let filtered = workOrders
    if (f.status) filtered = filtered.filter((w) => w.status === f.status)
    if (f.priority) filtered = filtered.filter((w) => w.priority === f.priority)
    if (f.equipment_id) filtered = filtered.filter((w) => w.equipment_id === f.equipment_id)
    if (f.site_id) {
      const eqIds = EQUIPMENT.filter((e) => e.site_id === f.site_id).map((e) => e.id)
      filtered = filtered.filter((w) => eqIds.includes(w.equipment_id))
    }
    if (f.search) {
      const q = f.search.toLowerCase()
      filtered = filtered.filter(
        (w) => w.title.toLowerCase().includes(q) || w.description.toLowerCase().includes(q),
      )
    }
    if (f.sort) {
      const desc = f.sort.startsWith('-')
      const key = (desc ? f.sort.slice(1) : f.sort) as 'scheduled_date' | 'priority'
      filtered = [...filtered].sort((a, b) => {
        const av = a[key] ?? ''
        const bv = b[key] ?? ''
        return desc ? (bv > av ? 1 : -1) : av > bv ? 1 : -1
      })
    }

    return HttpResponse.json(paginate(filtered, f.page!, f.page_size!))
  }),

  http.get('/api/work-orders/:id', async ({ params }) => {
    const err = await withRealism()
    if (err) return err
    const wo = workOrders.find((w) => w.id === params.id)
    if (!wo) return HttpResponse.json({ error: 'Not found' }, { status: 404 })
    return HttpResponse.json(wo)
  }),

  http.post('/api/work-orders', async ({ request }) => {
    const err = await withRealism()
    if (err) return err
    const body = (await request.json()) as Partial<WorkOrder>
    const created: WorkOrder = {
      id: `w${nextId++}`,
      equipment_id: body.equipment_id ?? '',
      title: body.title ?? '',
      description: body.description ?? '',
      status: 'open',
      priority: body.priority ?? 'medium',
      scheduled_date: body.scheduled_date ?? new Date().toISOString().slice(0, 10),
      completed_date: null,
    }
    workOrders = [created, ...workOrders]
    return HttpResponse.json(created, { status: 201 })
  }),

  http.patch('/api/work-orders/:id', async ({ params, request }) => {
    const err = await withRealism()
    if (err) return err
    const idx = workOrders.findIndex((w) => w.id === params.id)
    if (idx === -1) return HttpResponse.json({ error: 'Not found' }, { status: 404 })
    const body = (await request.json()) as Partial<WorkOrder>
    workOrders[idx] = { ...workOrders[idx], ...body }
    return HttpResponse.json(workOrders[idx])
  }),

  http.post('/api/work-orders/:id/complete', async ({ params }) => {
    const err = await withRealism()
    if (err) return err
    const idx = workOrders.findIndex((w) => w.id === params.id)
    if (idx === -1) return HttpResponse.json({ error: 'Not found' }, { status: 404 })
    workOrders[idx] = {
      ...workOrders[idx],
      status: 'done',
      completed_date: new Date().toISOString().slice(0, 10),
    }
    return HttpResponse.json(workOrders[idx])
  }),
]
