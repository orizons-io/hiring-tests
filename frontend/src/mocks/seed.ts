import type { Site, Equipment, WorkOrder } from '@/api/types'

export const SITES: Site[] = [
  { id: 's1', name: 'Tour Lyon Part-Dieu', address: '129 rue Servient, 69003 Lyon' },
  { id: 's2', name: 'Campus Confluence', address: '50 cours Charlemagne, 69002 Lyon' },
  { id: 's3', name: 'Immeuble Mercière', address: '11 rue Mercière, 69002 Lyon' },
  { id: 's4', name: 'Atrium Villeurbanne', address: '24 cours Émile Zola, 69100 Villeurbanne' },
  { id: 's5', name: 'Plateau Vaise', address: '8 quai Paul Sédallian, 69009 Lyon' },
  { id: 's6', name: 'Site Bron Industrie', address: '120 av. Franklin Roosevelt, 69500 Bron' },
  { id: 's7', name: 'Centre Oullins', address: '14 grande rue, 69600 Oullins' },
  { id: 's8', name: 'Espace Caluire', address: '6 av. de la République, 69300 Caluire' },
  { id: 's9', name: 'Maison Tassin', address: '32 av. Charles de Gaulle, 69160 Tassin' },
  { id: 's10', name: 'Halle Vénissieux', address: '5 rue Marcel Sembat, 69200 Vénissieux' },
]

const EQUIPMENT_NAMES: Record<Equipment['type'], string[]> = {
  hvac: ['Centrale traitement air', 'Roof-top', 'Pompe à chaleur', 'Splits étage'],
  elevator: ['Ascenseur principal', 'Monte-charge', 'Ascenseur secondaire'],
  fire_safety: ['SSI tableau', 'Désenfumage cage', 'Extincteurs hall', 'Centrale incendie'],
  electrical: ['TGBT', 'Onduleur', 'Tableau divisionnaire', 'Groupe électrogène'],
}

function generateEquipment(): Equipment[] {
  const out: Equipment[] = []
  let counter = 1
  for (const site of SITES) {
    const count = 4 + (parseInt(site.id.slice(1)) % 3)
    for (let i = 0; i < count; i++) {
      const types: Equipment['type'][] = ['hvac', 'elevator', 'fire_safety', 'electrical']
      const type = types[i % types.length]
      const names = EQUIPMENT_NAMES[type]
      const criticalities: Equipment['criticality'][] = ['low', 'medium', 'high']
      out.push({
        id: `e${counter}`,
        name: `${names[i % names.length]} ${site.name.split(' ')[0]}`,
        type,
        site_id: site.id,
        install_date: `${2018 + (counter % 6)}-0${1 + (counter % 9)}-1${counter % 9}`,
        criticality: criticalities[counter % 3],
      })
      counter++
    }
  }
  return out
}

export const EQUIPMENT: Equipment[] = generateEquipment()

const WO_TITLES = [
  'Maintenance préventive trimestrielle',
  'Remplacement filtre',
  'Contrôle annuel',
  'Diagnostic vibration',
  'Mise à niveau firmware',
  'Inspection visuelle',
  'Étalonnage capteur',
  'Test de charge',
  'Nettoyage approfondi',
  'Vérification sécurité',
]

function generateWorkOrders(): WorkOrder[] {
  const out: WorkOrder[] = []
  const statuses: WorkOrder['status'][] = ['open', 'in_progress', 'done']
  const priorities: WorkOrder['priority'][] = ['low', 'medium', 'high']
  for (let i = 0; i < 80; i++) {
    const eq = EQUIPMENT[i % EQUIPMENT.length]
    const status = statuses[i % 3]
    const day = (i % 28) + 1
    const month = (i % 12) + 1
    out.push({
      id: `w${i + 1}`,
      equipment_id: eq.id,
      title: WO_TITLES[i % WO_TITLES.length],
      description: `Intervention planifiée sur ${eq.name}.`,
      status,
      priority: priorities[i % 3],
      scheduled_date: `2026-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`,
      completed_date:
        status === 'done'
          ? `2026-${String(month).padStart(2, '0')}-${String(Math.min(28, day + 1)).padStart(2, '0')}`
          : null,
    })
  }
  return out
}

export const WORK_ORDERS: WorkOrder[] = generateWorkOrders()
