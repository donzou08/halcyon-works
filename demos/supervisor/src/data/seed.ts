/**
 * ============================================================================
 *  DEMO DATA — 100% FICTIONAL
 * ============================================================================
 *
 * Every company, person, site, phone number and coordinate below is invented.
 * "Meridian Contracts Pvt Ltd" is the same fictional general
 * contractor used in the companion quotation demo, so the two tell one story.
 *
 * Site coordinates are approximate points in the named industrial areas, spread
 * across four states so no screen reads as belonging to one region. They exist
 * so GPS check-in works reliably indoors during a meeting: the demo never asks
 * for the viewer's real location.
 * ============================================================================
 */

import type { DemoState, Issue, Site, Supervisor, Visit, WorkDay } from './types'

export const COMPANY = {
  name: 'Meridian Contracts Pvt Ltd',
  short: 'Meridian',
  tagline: 'General Contracting · Civil · Finishes · Site Services',
  city: 'India',
}

/** Materials a supervisor can log against a visit. All invented product names. */
export const MATERIAL_OPTIONS = [
  'Cement (50 kg)',
  'Screed compound (25 kg)',
  'Waterproofing membrane (roll)',
  'Primer, surface (20 L)',
  'Paint, finish coat (20 L)',
  'Gypsum board (sheet)',
  'Ceiling grid and tile (box)',
  'Line marking paint (4 L)',
]

export const DEMO_SUPERVISORS: Supervisor[] = [
  {
    id: 'sup-menon',
    name: 'Ravi Menon',
    phone: '+91 90000 00010',
    role: 'owner',
    homeLat: 18.5913,
    homeLng: 73.7389,
  },
  {
    id: 'sup-sharma',
    name: 'A. Sharma',
    phone: '+91 90000 00031',
    role: 'supervisor',
    homeLat: 18.6011,
    homeLng: 73.7602,
  },
  {
    id: 'sup-reddy',
    name: 'S. Reddy',
    phone: '+91 90000 00032',
    role: 'supervisor',
    homeLat: 22.9712,
    homeLng: 72.3801,
  },
  {
    id: 'sup-bose',
    name: 'D. Bose',
    phone: '+91 90000 00033',
    role: 'supervisor',
    homeLat: 28.4089,
    homeLng: 77.0507,
  },
]

const STAGES = ['Site preparation', 'First fix', 'Second fix', 'Finishing', 'Line marking']

export const DEMO_SITES: Site[] = [
  {
    id: 'site-northgate',
    name: 'Northgate Logistics · Warehouse B',
    client: 'Northgate Logistics Park Pvt Ltd',
    address: 'Survey No. 214, Hinjawadi Phase II, Pune 411057',
    lat: 18.5921,
    lng: 73.7382,
    system: 'Screed and industrial floor coating',
    areaSqm: 1672,
    stages: STAGES,
    startDate: '2026-07-13',
    targetEndDate: '2026-08-05',
    active: true,
  },
  {
    id: 'site-vantage',
    name: 'Vantage Cold Chain · Cold Store 2',
    client: 'Vantage Cold Chain Ltd',
    address: 'Plot 61, Sanand Industrial Estate, Ahmedabad 382330',
    lat: 22.9765,
    lng: 72.3844,
    system: 'Floor screed, 75mm',
    areaSqm: 883,
    stages: STAGES.slice(0, 4),
    startDate: '2026-07-20',
    targetEndDate: '2026-08-12',
    active: true,
  },
  {
    id: 'site-crestwood',
    name: 'Crestwood Hospitality · Tower A',
    client: 'Crestwood Hospitality Group',
    address: 'Sector 48, Sohna Road, Gurugram 122018',
    lat: 28.4142,
    lng: 77.0431,
    system: 'Partitions, ceilings and paint',
    areaSqm: 2044,
    stages: STAGES,
    startDate: '2026-07-06',
    targetEndDate: '2026-08-01',
    active: true,
  },
  {
    id: 'site-silverline',
    name: 'Silverline Textiles · Unit 4',
    client: 'Silverline Textiles Ltd',
    address: 'Focal Point Phase VI, Ludhiana 141010',
    lat: 30.8998,
    lng: 75.8573,
    system: 'Waterproofing and screed',
    areaSqm: 1152,
    stages: STAGES,
    startDate: '2026-07-27',
    targetEndDate: '2026-08-20',
    active: true,
  },
]

/** Local ISO date (yyyy-mm-dd) — never UTC, or the demo flips day at 5:30am IST. */
export function isoDate(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

/** A timestamp `hours` before `base`, as an ISO string. */
function hoursAgo(base: Date, hours: number): string {
  return new Date(base.getTime() - hours * 3600_000).toISOString()
}

/** A timestamp `days` before `base`, at `hour` local time. */
function daysAgoAt(base: Date, days: number, hour: number): Date {
  const d = new Date(base)
  d.setDate(d.getDate() - days)
  d.setHours(hour, 0, 0, 0)
  return d
}

/**
 * A closed-out visit from earlier in a project.
 *
 * These exist so sites that started weeks ago don't read as 0% complete — the
 * progress bars are computed from logged coverage, so the history has to be
 * there for the numbers to make sense.
 */
function pastVisit(
  base: Date,
  args: {
    id: string
    siteId: string
    supervisorId: string
    daysAgo: number
    target: string
    actual: string
    stage: string
    coverage: Visit['coverage']
    headcount: number
  },
): Visit {
  const start = daysAgoAt(base, args.daysAgo, 9)
  const end = daysAgoAt(base, args.daysAgo, 17)
  return {
    id: args.id,
    siteId: args.siteId,
    supervisorId: args.supervisorId,
    date: isoDate(start),
    status: 'completed',
    checkinTime: start.toISOString(),
    checkinLat: 0,
    checkinLng: 0,
    checkinAccuracy: 12,
    checkinDistance: 40,
    targetWork: args.target,
    headcount: args.headcount,
    materials: [],
    checkinPhotos: [],
    checkinNotes: '',
    checkoutTime: end.toISOString(),
    actualWork: args.actual,
    stageReached: args.stage,
    coverage: args.coverage,
    incompleteReason: '',
    checkoutPhotos: [],
  }
}

/**
 * Build today's activity relative to the current time, so the dashboard is
 * never empty and never looks stale:
 *
 *  - Northgate → In Progress      (A. Sharma checked in, still on site)
 *  - Coastal  → Completed Today  (A. Devi checked in and out)
 *  - Sunrise  → Issue Reported   (S. Palanisamy left an open safety issue)
 *  - Bluewave → Not Started
 */
export function buildSeedState(now = new Date()): DemoState {
  const today = isoDate(now)

  const workDays: WorkDay[] = [
    {
      id: 'wd-kumar',
      supervisorId: 'sup-sharma',
      date: today,
      type: 'work',
      startTime: hoursAgo(now, 3.5),
      endTime: null,
      status: 'open',
    },
    {
      id: 'wd-devi',
      supervisorId: 'sup-reddy',
      date: today,
      type: 'work',
      startTime: hoursAgo(now, 6),
      endTime: null,
      status: 'open',
    },
    {
      id: 'wd-palani',
      supervisorId: 'sup-bose',
      date: today,
      type: 'work',
      startTime: hoursAgo(now, 7),
      endTime: null,
      status: 'open',
    },
  ]

  const visits: Visit[] = [
    // ---- Earlier in each project, so progress bars have something behind them ----
    pastVisit(now, {
      id: 'v-orion-h1',
      siteId: 'site-northgate',
      supervisorId: 'sup-sharma',
      daysAgo: 5,
      target: 'Grind and prepare the full warehouse floor.',
      actual: 'Shot-blasting and grinding completed across the whole floor. Dust extracted and swept.',
      stage: 'Site preparation',
      coverage: [{ category: 'surface_prep', qty: 1672, unit: 'sqm', thicknessMm: null }],
      headcount: 7,
    }),
    pastVisit(now, {
      id: 'v-orion-h2',
      siteId: 'site-northgate',
      supervisorId: 'sup-sharma',
      daysAgo: 3,
      target: 'Primer across bays 1 and 2.',
      actual: 'Primer applied across bays 1 and 2 and left to cure overnight.',
      stage: 'First fix',
      coverage: [{ category: 'primer', qty: 1050, unit: 'sqm', thicknessMm: null }],
      headcount: 6,
    }),
    pastVisit(now, {
      id: 'v-coastal-h1',
      siteId: 'site-crestwood',
      supervisorId: 'sup-reddy',
      daysAgo: 12,
      target: 'Site preparation across the whole podium level.',
      actual: 'Grinding and joint cutting completed across both chambers.',
      stage: 'Site preparation',
      coverage: [{ category: 'surface_prep', qty: 2044, unit: 'sqm', thicknessMm: null }],
      headcount: 10,
    }),
    pastVisit(now, {
      id: 'v-coastal-h2',
      siteId: 'site-crestwood',
      supervisorId: 'sup-reddy',
      daysAgo: 8,
      target: 'Primer across both chambers.',
      actual: 'Primer completed across both chambers. Moisture readings within limits.',
      stage: 'First fix',
      coverage: [{ category: 'primer', qty: 2044, unit: 'sqm', thicknessMm: null }],
      headcount: 8,
    }),

    // ---- Today ----
    // Northgate: on site right now.
    {
      id: 'v-orion',
      siteId: 'site-northgate',
      supervisorId: 'sup-sharma',
      date: today,
      status: 'active',
      checkinTime: hoursAgo(now, 2.4),
      checkinLat: 13.1145,
      checkinLng: 80.1551,
      checkinAccuracy: 12,
      checkinDistance: 38,
      targetWork: 'Close out first fix in bays 3 and 4, start second fix in bay 3.',
      headcount: 6,
      materials: ['Primer, surface (20 L)', 'Screed compound (25 kg)'],
      checkinPhotos: [],
      checkinNotes: 'Floor swept and shot-blasted yesterday. Ready for primer.',
      checkoutTime: null,
      actualWork: '',
      stageReached: '',
      coverage: [],
      incompleteReason: '',
      checkoutPhotos: [],
    },
    // Coastal — completed today.
    {
      id: 'v-coastal',
      siteId: 'site-crestwood',
      supervisorId: 'sup-reddy',
      date: today,
      status: 'completed',
      checkinTime: hoursAgo(now, 5.5),
      checkinLat: 13.2213,
      checkinLng: 80.3207,
      checkinAccuracy: 9,
      checkinDistance: 45,
      targetWork: 'Lay PU concrete screed across chamber 2 (600 sqm target).',
      headcount: 9,
      materials: ['PU concrete mortar (25 kg)', 'Hardener (10 kg)'],
      checkinPhotos: [],
      checkinNotes: '',
      checkoutTime: hoursAgo(now, 0.75),
      actualWork:
        'Screed laid across chamber 2. Surface levelled and trowel-finished. Chamber sealed off overnight to cure.',
      stageReached: 'Second fix',
      coverage: [
        { category: 'screed', qty: 580, unit: 'sqm', thicknessMm: 6 },
        { category: 'filling', qty: 45, unit: 'kg', thicknessMm: null },
      ],
      incompleteReason: 'Short of the 600 sqm target. Last 20 sqm blocked by a pallet stack.',
      checkoutPhotos: [],
    },
    // Sunrise — visit closed, but it left an open issue behind.
    {
      id: 'v-sunrise',
      siteId: 'site-vantage',
      supervisorId: 'sup-bose',
      date: today,
      status: 'completed',
      checkinTime: hoursAgo(now, 6.5),
      checkinLat: 12.9677,
      checkinLng: 79.9433,
      checkinAccuracy: 15,
      checkinDistance: 41,
      targetWork: 'Site preparation and moisture test across cold store 2.',
      headcount: 4,
      materials: ['Thinner / solvent (5 L)'],
      checkinPhotos: [],
      checkinNotes: '',
      checkoutTime: hoursAgo(now, 2),
      actualWork:
        'Grinding completed across 340 sqm. Moisture readings taken. Two zones came back high.',
      stageReached: 'Site preparation',
      coverage: [{ category: 'surface_prep', qty: 340, unit: 'sqm', thicknessMm: null }],
      incompleteReason: '',
      checkoutPhotos: [],
    },
  ]

  const issues: Issue[] = [
    {
      id: 'iss-sunrise-1',
      siteId: 'site-vantage',
      supervisorId: 'sup-bose',
      type: 'quality',
      severity: 'high',
      description:
        'Moisture reading above limit in two zones near the dock doors. Cannot prime until it dries or we add a moisture barrier. Needs a decision.',
      status: 'open',
      photos: [],
      createdAt: hoursAgo(now, 2.1),
      resolvedAt: null,
    },
    // Deliberately on Northgate, not Crestwood: Northgate already reads "In Progress"
    // (someone is on site), so this issue shows up in the owner's attention list
    // without overwriting a status — and it leaves Coastal free to demonstrate
    // "Completed Today". All four dashboard statuses are visible at once.
    {
      id: 'iss-orion-1',
      siteId: 'site-northgate',
      supervisorId: 'sup-sharma',
      type: 'safety',
      severity: 'medium',
      description:
        'Forklift route still crosses the freshly primed bay. Barricades requested from the client stores. Needs chasing before the screed goes down.',
      status: 'open',
      photos: [],
      createdAt: hoursAgo(now, 1.5),
      resolvedAt: null,
    },
  ]

  return {
    supervisors: DEMO_SUPERVISORS,
    sites: DEMO_SITES,
    visits,
    workDays,
    issues,
    clockOffsetMin: 0,
    seededOn: today,
  }
}
