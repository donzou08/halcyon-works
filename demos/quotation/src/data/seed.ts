/**
 * ============================================================================
 *  SEED DATA · ENTIRELY FICTIONAL
 * ============================================================================
 *
 * Every value in this file is invented. The company, its customers, the people,
 * the GSTINs, the phone numbers, the addresses and all the rates are made up.
 * Nothing here comes from any real business.
 *
 * "Meridian Contracts Pvt Ltd" is a fictional general contractor used across
 * both portfolio demos so the two tell one coherent story.
 *
 * Two deliberate choices, both of which matter:
 *
 * 1. **General contracting, not one trade.** The catalogue is site work priced
 *    by area: preparation, screeds, plaster, waterproofing, paint, partitions,
 *    ceilings, tiling, coatings. A contractor in any of those trades should
 *    recognise their own rate card here rather than somebody else's.
 *
 * 2. **Spread across India, not one state.** Sites sit in Maharashtra, Gujarat,
 *    Haryana, Punjab and Telangana. Meridian is registered in Maharashtra, so
 *    the Maharashtra site bills CGST plus SGST and the rest bill IGST. That is
 *    the tax split doing real work rather than being described, and it means no
 *    screen reads as belonging to one region.
 *
 * Site labels are structural (Warehouse B, Tower A, Plant 2) because that is
 * how contractors actually refer to sites, and because it keeps geography off
 * every list, dropdown and dashboard. The full address appears only on the
 * quotation document itself.
 * ============================================================================
 */

import { SQFT_PER_SQM, type AppConfig, type Customer, type FlooringSystem, type Site } from '../types'

export const APP_NAME = 'Meridian Quotation'

/** Rate card figures are authored in ₹ per square foot (how the trade quotes),
 *  and stored canonically per square metre for the engine. */
const perSqFt = (rate: number) => Math.round(rate * SQFT_PER_SQM * 100) / 100

type SystemSpec = {
  id: string
  name: string
  category: string
  ratePerSqFt: number
  thicknessMm?: number
  description: string
}

/** Invented rate card for a general contractor. Every figure is fictional and
 *  chosen only to sit in a plausible national range. */
const RATE_CARD: SystemSpec[] = [
  {
    id: 'prep-clear',
    name: 'Site preparation and clearing',
    category: 'Preparation',
    ratePerSqFt: 18,
    description: 'Debris removal, grinding and surface make-good before work starts',
  },
  {
    id: 'screed-50',
    name: 'Floor screed, 50mm',
    category: 'Civil works',
    ratePerSqFt: 95,
    thicknessMm: 50,
    description: 'Levelling screed laid to falls where required',
  },
  {
    id: 'screed-75',
    name: 'Floor screed, 75mm',
    category: 'Civil works',
    ratePerSqFt: 128,
    thicknessMm: 75,
    description: 'Heavier build where the slab carries wheeled loads',
  },
  {
    id: 'plaster-int',
    name: 'Internal wall plastering',
    category: 'Civil works',
    ratePerSqFt: 42,
    description: 'Two coat cement plaster, rendered and rubbed smooth',
  },
  {
    id: 'waterproof-roof',
    name: 'Waterproofing, exposed roof',
    category: 'Waterproofing',
    ratePerSqFt: 88,
    description: 'Membrane system with protective screed over',
  },
  {
    id: 'paint-2coat',
    name: 'Painting, primer and two coats',
    category: 'Finishes',
    ratePerSqFt: 34,
    description: 'Surface preparation, one primer coat and two finish coats',
  },
  {
    id: 'partition-gyp',
    name: 'Gypsum partition, both faces',
    category: 'Finishes',
    ratePerSqFt: 135,
    description: 'Steel stud frame, boarded and taped both sides',
  },
  {
    id: 'ceiling-grid',
    name: 'Grid false ceiling',
    category: 'Finishes',
    ratePerSqFt: 110,
    description: 'Exposed grid with mineral fibre tiles and edge trim',
  },
  {
    id: 'tiling-vit',
    name: 'Vitrified floor tiling',
    category: 'Finishes',
    ratePerSqFt: 165,
    description: 'Laid on adhesive bed, joints grouted and cleaned',
  },
  {
    id: 'coat-industrial',
    name: 'Industrial floor coating, 3mm',
    category: 'Coatings',
    ratePerSqFt: 185,
    thicknessMm: 3,
    description: 'Seamless coating for plant and warehouse floors',
  },
]

export const DEFAULT_SYSTEMS: FlooringSystem[] = RATE_CARD.map((s) => ({
  id: s.id,
  name: s.name,
  category: s.category,
  ratePerSqm: perSqFt(s.ratePerSqFt),
  description: s.description,
  ...(s.thicknessMm != null ? { defaultThicknessMm: s.thicknessMm } : {}),
}))

export const DEFAULT_CONFIG: AppConfig = {
  company: {
    name: 'Meridian Contracts Pvt Ltd',
    tagline: 'General Contracting · Civil · Finishes · Site Services',
    addressLines: [
      'Unit 7, Phase II Industrial Area',
      'Pimpri, Pune - 411018, Maharashtra',
    ],
    gstNumber: '27AAAAA0000A1Z5',
    sacCode: '995473',
    phone: '+91 90000 00010',
    email: 'projects@meridiancontracts.example',
    website: 'meridiancontracts.example',
    signatoryName: 'R. Menon',
    signatoryTitle: 'Managing Director',
    quotePrefix: 'MC/QTN',
  },
  systems: DEFAULT_SYSTEMS,
  filler: { name: 'Crack filling and surface repair compound', ratePerKg: 185 },
  lineWidths: [
    { id: 'w2', label: '2 inch', ratePerFoot: 22 },
    { id: 'w3', label: '3 inch', ratePerFoot: 28 },
    { id: 'w4', label: '4 inch', ratePerFoot: 35 },
  ],
  cgstRate: 0.09,
  sgstRate: 0.09,
  igstRate: 0.18,
  bankDetails: {
    accountName: 'Meridian Contracts Pvt Ltd',
    accountNumber: '0000 0000 0000',
    bank: 'Sample Bank of India',
    branch: 'Pimpri',
    ifsc: 'SAMP0000001',
  },
  warranty: 'Twelve (12) months from the date of handover against workmanship and material defects, subject to the works being used within the agreed loading and exposure limits.',
  defaultSubject: 'Quotation for Site Works',
  paymentTerms: [
    '50% advance along with the Purchase Order.',
    '40% on receipt of material at site and before commencement of work.',
    '10% on completion and submission of bills.',
    'Purchase Order for materials and Work Order for execution to be raised in the name of Meridian Contracts Pvt Ltd.',
  ],
  supportRequired: [
    '24-hour working access to the work area.',
    'Water and electricity free of cost at site.',
    'Secure covered space to store our materials at site.',
    'Work area to be barricaded and free of traffic during and after execution.',
    'No dust-generating or water-splashing work in adjacent areas while finishes are curing.',
    'All machinery and equipment in the area to be protected and covered by the client.',
  ],
  validityDays: 30,
  rounding: { decimals: 2, step: 0 },
}

// ---- Fictional customers and sites -----------------------------------------

export const DEMO_CUSTOMERS: Customer[] = [
  {
    id: 'cust-northgate',
    code: 'MC/C/0001',
    name: 'Northgate Logistics Park Pvt Ltd',
    address: 'Survey No. 214, Hinjawadi Phase II, Pune - 411057',
    gstNumber: '27BBBBB1111B1Z4',
  },
  {
    id: 'cust-vantage',
    code: 'MC/C/0002',
    name: 'Vantage Cold Chain Ltd',
    address: 'Plot 61, Sanand Industrial Estate, Ahmedabad - 382330',
    gstNumber: '24CCCCC2222C1Z3',
  },
  {
    id: 'cust-crestwood',
    code: 'MC/C/0003',
    name: 'Crestwood Hospitality Group',
    address: 'Sector 48, Sohna Road, Gurugram - 122018',
    gstNumber: '06DDDDD3333D1Z2',
  },
  {
    id: 'cust-silverline',
    code: 'MC/C/0004',
    name: 'Silverline Textiles Ltd',
    address: 'Focal Point Phase VI, Ludhiana - 141010',
    gstNumber: '03EEEEE4444E1Z1',
  },
]

/**
 * Silverline has a second site in Telangana. That is deliberate: Meridian is
 * registered in Maharashtra, so switching sites moves the quote between
 * CGST+SGST and IGST live, without inventing another customer.
 */
export const DEMO_SITES: Site[] = [
  {
    id: 'site-northgate-warehouse-b',
    customerId: 'cust-northgate',
    label: 'Warehouse B',
    address: 'Survey No. 214, Hinjawadi Phase II, Pune',
    pincode: '411057',
    state: 'Maharashtra',
    contactName: 'Mr. G. Deshpande',
    contactPhone: '+91 90000 00021',
    contactEmail: 'gd@northgatepark.example',
  },
  {
    id: 'site-vantage-coldstore-2',
    customerId: 'cust-vantage',
    label: 'Cold Store 2',
    address: 'Plot 61, Sanand Industrial Estate, Ahmedabad',
    pincode: '382330',
    state: 'Gujarat',
    contactName: 'Ms. L. Bhatt',
    contactPhone: '+91 90000 00022',
    contactEmail: 'bhatt@vantagecold.example',
  },
  {
    id: 'site-crestwood-tower-a',
    customerId: 'cust-crestwood',
    label: 'Tower A, Podium Level',
    address: 'Sector 48, Sohna Road, Gurugram',
    pincode: '122018',
    state: 'Haryana',
    contactName: 'Mr. D. Rathore',
    contactPhone: '+91 90000 00023',
    contactEmail: 'rathore@crestwood.example',
  },
  {
    id: 'site-silverline-unit-4',
    customerId: 'cust-silverline',
    label: 'Unit 4, Dye House',
    address: 'Focal Point Phase VI, Ludhiana',
    pincode: '141010',
    state: 'Punjab',
    contactName: 'Mr. S. Grewal',
    contactPhone: '+91 90000 00024',
    contactEmail: 'grewal@silverlinetex.example',
  },
  {
    id: 'site-silverline-plant-2',
    customerId: 'cust-silverline',
    label: 'Plant 2',
    address: 'Bollaram Industrial Area, Medak District',
    pincode: '502325',
    state: 'Telangana',
    contactName: 'Mr. S. Grewal',
    contactPhone: '+91 90000 00024',
    contactEmail: 'grewal@silverlinetex.example',
  },
]

/** Fictional team. Menon is the owner; Sharma is a sales rep. */
export const DEMO_USERS = [
  { id: 'u-owner', name: 'R. Menon', role: 'owner' as const, title: 'Managing Director' },
  { id: 'u-sales', name: 'A. Sharma', role: 'sales' as const, title: 'Sales Executive' },
]

/** Next serial the demo will hand out. Seeded history occupies 0038 to 0042. */
export const NEXT_SERIAL_NUMBER = 43
