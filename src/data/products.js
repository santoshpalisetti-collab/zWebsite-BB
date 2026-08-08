const productMeasurements = [
  'M-PRODUCTS-022', 'M-PRODUCTS-023', 'M-PRODUCTS-024', 'M-PRODUCTS-025',
  'M-PRODUCTS-026', 'M-PRODUCTS-027', 'M-PRODUCTS-028',
  'M-PRODUCTS-029', 'M-PRODUCTS-030', 'M-PRODUCTS-031', 'M-PRODUCTS-032',
]

export const products = Object.freeze(productMeasurements.map((measurementId, index) => {
  const position = index + 1
  const row = position <= 4 ? 1 : position <= 7 ? 2 : 3
  const rowStart = row === 1 ? 1 : row === 2 ? 5 : 8

  return Object.freeze({
    id: `product-${String(position).padStart(2, '0')}`,
    position,
    row,
    column: position - rowStart + 1,
    measurementId,
    nameRecordId: position === 1 ? 'C-PRODUCTS-003' : null,
    assetKey: null,
    presentationState: position === 1 ? 'confirmed-label' : 'reference-low-detail',
    pendingIds: ['P-024', 'P-025'],
  })
}))

export const productRows = Object.freeze([
  products.slice(0, 4),
  products.slice(4, 7),
  products.slice(7, 11),
])
