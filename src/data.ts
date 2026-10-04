export type Status = 'pending' | 'flagged' | 'approved' | 'rejected'
export type Row = {
  id: string
  catalog: string
  page: number
  description: string
  sku: string
  price: string
  unit: string
  confidence: number
  status: Status
  flags: string[]
}

const items = [
  ['Hex bolt M8 x 40 zinc', 'HB-M8-40-ZN', '0.18', 'EA'],
  ['Hex bolt M10 x 60 zinc', 'HB-M10-60-ZN', '0.29', 'EA'],
  ['Flat washer M8 stainless', 'FW-M8-SS', '0.12', 'EA'],
  ['Nylon lock nut M10', 'NLN-M10', '0.22', 'EA'],
  ['Pipe clamp 25mm galvanized', 'PC-25-GALV', '1.45', 'EA'],
  ['Ball valve 1/2 inch brass', 'BV-050-BRS', '8.95', 'EA'],
  ['PTFE thread seal tape 12m', 'TST-12-WHT', '1.10', 'EA'],
  ['Rubber gasket 50mm EPDM', 'GSK-50-EPDM', '0.76', 'EA'],
  ['Spring washer M12', 'SWW-M12', '0.14', 'EA'],
  ['Stainless hose clamp 16-25mm', 'HC-1625-SS', '2.30', 'EA'],
  ['Copper elbow 15mm', 'ELB-15-CU', '3.75', 'EA'],
  ['PVC conduit 20mm x 3m', 'CON-20-3M', '4.20', 'LENGTH'],
  ['Cable tie 200mm black', 'CT-200-BLK', '0.05', 'EA'],
  ['Cable gland M20 IP68', 'CG-M20-IP68', '1.92', 'EA'],
  ['Threaded rod M12 x 1m', 'TR-M12-1M', '2.80', 'EA'],
  ['Lever handle chrome pair', 'LH-CHR-PAIR', '6.50', 'PAIR'],
  ['Door hinge 100mm ball bearing', 'HNG-100-BB', '3.20', 'EA'],
  ['Safety padlock keyed alike', 'PL-KA-40', '11.90', 'EA'],
  ['Cutting disc 115mm metal', 'DISC-115-MET', '1.25', 'EA'],
  ['Drill bit HSS 8mm', 'DB-HSS-08', '2.60', 'EA'],
]

const catalogs = ['Northern Fasteners / Spring 2024', 'PlumbRight Wholesale / 2024', 'Workshop Essentials / Q3']
const statuses: Status[] = ['approved', 'approved', 'flagged', 'pending', 'approved', 'pending', 'flagged', 'approved', 'pending', 'approved', 'pending', 'approved', 'flagged', 'approved', 'pending', 'approved', 'pending', 'flagged', 'approved', 'pending']

export const seedRows: Row[] = catalogs.flatMap((catalog, catalogIndex) => items.map((item, itemIndex) => {
  const suspicious = (catalogIndex === 1 && itemIndex === 6) || (catalogIndex === 2 && itemIndex === 12)
  const commaPrice = catalogIndex === 0 && itemIndex === 10
  const status = statuses[(itemIndex + catalogIndex * 3) % statuses.length]
  return {
    id: `${catalogIndex + 1}-${itemIndex + 1}`,
    catalog,
    page: Math.floor(itemIndex / 5) + 1,
    description: item[0],
    sku: suspicious ? `${item[1]}?` : item[1],
    price: commaPrice ? '3,75' : item[2],
    unit: item[3],
    confidence: suspicious ? 61 : commaPrice ? 68 : 86 + ((itemIndex + catalogIndex) % 12),
    status: suspicious || commaPrice ? 'flagged' : status,
    flags: suspicious ? ['Suspicious SKU'] : commaPrice ? ['Price format'] : status === 'pending' ? ['Needs review'] : [],
  }
}))

export const sampleCatalogs = [
  { name: catalogs[0], file: 'northern-fasteners-spring-2024.pdf', pages: 8, rows: 20, status: 'In review', updated: 'Today, 09:42' },
  { name: catalogs[1], file: 'plumbright-price-list.pdf', pages: 5, rows: 20, status: 'Needs attention', updated: 'Yesterday, 16:18' },
  { name: catalogs[2], file: 'workshop-essentials-q3.jpg', pages: 3, rows: 20, status: 'Approved', updated: 'Sep 28, 11:06' },
]
