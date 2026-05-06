export type SiteId = string
export type EquipmentId = string
export type WorkOrderId = string

export type EquipmentType = 'hvac' | 'elevator' | 'fire_safety' | 'electrical'
export type Criticality = 'low' | 'medium' | 'high'
export type WorkOrderStatus = 'open' | 'in_progress' | 'done'
export type Priority = 'low' | 'medium' | 'high'

export interface Site {
  id: SiteId
  name: string
  address: string
}

export interface Equipment {
  id: EquipmentId
  name: string
  type: EquipmentType
  site_id: SiteId
  install_date: string
  criticality: Criticality
}

export interface WorkOrder {
  id: WorkOrderId
  equipment_id: EquipmentId
  title: string
  description: string
  status: WorkOrderStatus
  priority: Priority
  scheduled_date: string
  completed_date: string | null
}

export interface Page<T> {
  items: T[]
  total: number
  page: number
  page_size: number
}

export interface WorkOrderFilters {
  status?: WorkOrderStatus
  priority?: Priority
  site_id?: SiteId
  equipment_id?: EquipmentId
  search?: string
  page?: number
  page_size?: number
  sort?: 'scheduled_date' | '-scheduled_date' | 'priority' | '-priority'
}
