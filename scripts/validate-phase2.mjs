import { createHash } from 'node:crypto'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import process from 'node:process'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const reportsDirectory = path.join(root, 'artifacts/phase-2/reports')
const cli = Object.fromEntries(process.argv.slice(2).map((value) => {
  const [key, ...rest] = value.replace(/^--/, '').split('=')
  return [key, rest.length ? rest.join('=') : true]
}))

const authorities = {
  measurements: 'docs/reference-measurements.md',
  content: 'docs/content-typography-register.md',
  assets: 'docs/asset-manifest.md',
  pending: 'docs/pending.md',
  deltas: 'docs/visual-delta-ledger.md',
  reference: 'Webpage.png',
}

const expected = Object.freeze({
  referenceWidth: 1440,
  referenceHeight: 7820,
  referenceSha256: '3e1aa4b93d48b97524f1f8bac6a013d6cec468f57cdbf0ce2b209469f0f368fd',
  measurements: 93,
  content: 66,
  assets: 56,
  screenshotAssets: 38,
  cssAssets: 18,
  assetQuality: { clean: 27, 'usable-temporary': 23, 'layout-only': 3, 'not-viable': 3 },
  pending: 35,
  categories: 17,
  sections: 11,
  products: 11,
  productRows: [4, 3, 4],
})

const canonicalSections = [
  'announcement', 'site-header', 'hero', 'about', 'purpose', 'brand-ticker',
  'products', 'testimonials', 'featured-product', 'faq', 'site-footer',
]

const canonicalCategories = [
  'page-height', 'section-boundary', 'position', 'size', 'typography', 'wrap',
  'spacing', 'crop', 'scale', 'color', 'border', 'radius', 'shadow', 'decoration',
  'layering', 'interaction-state', 'responsive-overflow',
]
const permittedAbsentRuntimeAssets = Object.freeze(['about.granola.scatter'])

const readAuthority = async (key) => readFile(path.join(root, authorities[key]), 'utf8')
const unique = (values) => [...new Set(values)]
const ids = (text, expression) => unique([...text.matchAll(expression)].map((match) => match[1]))
const markdownRows = (text) => text.split('\n').filter((line) => line.startsWith('|')).map((line) => line.split('|').slice(1, -1).map((cell) => cell.trim()))
const sha256 = (buffer) => createHash('sha256').update(buffer).digest('hex')
const check = (name, actual, wanted, details = {}) => ({ name, actual, expected: wanted, pass: JSON.stringify(actual) === JSON.stringify(wanted), ...details })

const parsePngDimensions = (buffer) => {
  if (buffer.toString('ascii', 1, 4) !== 'PNG') throw new Error('Webpage.png is not a PNG file')
  return { width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) }
}

const optionalImport = async (relativePath) => {
  try {
    return await import(`${pathToFileURL(path.join(root, relativePath)).href}?validation=${Date.now()}`)
  } catch (error) {
    return { __error: error.message }
  }
}

await mkdir(reportsDirectory, { recursive: true })

const [measurementText, contentText, assetText, pendingText, deltaText, referenceBuffer] = await Promise.all([
  readAuthority('measurements'), readAuthority('content'), readAuthority('assets'), readAuthority('pending'), readAuthority('deltas'), readFile(path.join(root, authorities.reference)),
])

const measurementRows = markdownRows(measurementText).filter((row) => [14, 15].includes(row.length) && /^M-[A-Z0-9-]+$/.test(row[0]?.replaceAll('`', '')))
const measurementIds = unique(measurementRows.map((row) => row[0].replaceAll('`', '')))
const expectedMeasurements = Object.fromEntries(measurementRows.map((row) => [row[0].replaceAll('`', ''), {
  id: row[0].replaceAll('`', ''),
  section: row[1],
  element: row[2],
  rectangle: { x: Number(row[3]), y: Number(row[4]), width: Number(row[5]), height: Number(row[6]) },
  evidenceClass: row[10],
  tolerance: row[11],
}]))
const contentRows = markdownRows(contentText).filter((row) => /^C-[A-Z0-9-]+$/.test(row[0]?.replaceAll('`', '')))
const contentIds = unique(contentRows.map((row) => row[0].replaceAll('`', '')))
const assetRows = markdownRows(assetText).filter((row) => row.length === 21 && /^`[^`]+`$/.test(row[0] || '') && !['`key`', '`null`'].includes(row[0]))
const assetKeys = unique(assetRows.map((row) => row[0].replaceAll('`', '')))
const assetSourceCounts = assetRows.reduce((totals, row) => {
  const source = row[4]?.replaceAll('`', '')
  if (source === 'reference-crop') totals.screenshot += 1
  if (source === 'css') totals.css += 1
  return totals
}, { screenshot: 0, css: 0 })
const assetQualityCounts = assetRows.reduce((totals, row) => {
  const quality = row[14]?.replaceAll('`', '')
  if (quality in totals) totals[quality] += 1
  return totals
}, { clean: 0, 'usable-temporary': 0, 'layout-only': 0, 'not-viable': 0 })
const pendingIds = ids(pendingText, /\b(P-\d{3})\b/g)
const deltaCategories = canonicalCategories.filter((category) => deltaText.includes(`\`${category}\``))
const referenceDimensions = parsePngDimensions(referenceBuffer)

const [contentModule, productModule, faqModule, testimonialModule, navigationModule, assetModule] = await Promise.all([
  optionalImport('src/content/pageContent.js'), optionalImport('src/data/products.js'), optionalImport('src/data/faqs.js'),
  optionalImport('src/data/testimonials.js'), optionalImport('src/config/navigation.js'), optionalImport('src/config/assetRegistry.js'),
])

const implementation = {
  modules: {
    content: contentModule.__error || null,
    products: productModule.__error || null,
    faqs: faqModule.__error || null,
    testimonials: testimonialModule.__error || null,
    navigation: navigationModule.__error || null,
    assets: assetModule.__error || null,
  },
  contentIds: contentModule.contentRecords?.map((record) => record.id) || [],
  products: productModule.products || [],
  productRows: productModule.productRows?.map((row) => row.length) || [],
  faqs: faqModule.faqs || [],
  testimonials: testimonialModule.testimonials || [],
  sections: navigationModule.sectionIds || [],
  assetKeys: assetModule.assetRegistry ? Object.keys(assetModule.assetRegistry) : assetModule.assetRecords?.map((record) => record.key) || [],
}

const checks = [
  check('reference-sha256', sha256(referenceBuffer), expected.referenceSha256),
  check('reference-dimensions', referenceDimensions, { width: expected.referenceWidth, height: expected.referenceHeight }),
  check('authority-measurement-count', measurementIds.length, expected.measurements, { duplicateRows: measurementRows.length - measurementIds.length }),
  check('authority-content-count', contentIds.length, expected.content, { duplicateRows: contentRows.length - contentIds.length }),
  check('authority-asset-count', assetKeys.length, expected.assets, { duplicateRows: assetRows.length - assetKeys.length }),
  check('authority-asset-source-counts', assetSourceCounts, { screenshot: expected.screenshotAssets, css: expected.cssAssets }),
  check('authority-asset-quality-counts', assetQualityCounts, expected.assetQuality),
  check('authority-pending-count', pendingIds.length, expected.pending),
  check('authority-delta-category-count', deltaCategories.length, expected.categories),
  check('implementation-content-count', implementation.contentIds.length, expected.content),
  check('implementation-content-identity', [...implementation.contentIds].sort(), [...contentIds].sort()),
  check('implementation-product-count', implementation.products.length, expected.products),
  check('implementation-product-rows', implementation.productRows, expected.productRows),
  check('implementation-faq-count', implementation.faqs.length, 3),
  check('implementation-faq-reference-state', implementation.faqs.map((faq) => faq.defaultOpenAtReference), [true, true, true]),
  check('implementation-testimonial-count', implementation.testimonials.length, 1),
  check('implementation-section-order', implementation.sections, canonicalSections),
  check('implementation-asset-count', implementation.assetKeys.length, expected.assets),
  check('implementation-asset-identity', [...implementation.assetKeys].sort(), [...assetKeys].sort()),
]

const report = {
  schemaVersion: 1,
  generatedAt: new Date().toISOString(),
  mode: 'inventory',
  authority: { measurementIds, contentIds, assetKeys, pendingIds, deltaCategories },
  implementation,
  checks,
  summary: {
    passed: checks.filter((item) => item.pass).length,
    failed: checks.filter((item) => !item.pass).length,
    acceptance: checks.every((item) => item.pass) ? 'inventory-valid' : 'inventory-incomplete',
  },
  notes: [
    'M-ANNOUNCEMENT-020 is supplemental evidence and is not promoted into the authoritative table set.',
    'A failed implementation check is an integration blocker, not permission to alter an authority count.',
    'This report does not establish pixel compliance.',
  ],
}

const reportPath = path.join(reportsDirectory, 'inventory-validation.json')
await writeFile(reportPath, `${JSON.stringify(report, null, 2)}\n`)

for (const item of checks) console.log(`${item.pass ? 'PASS' : 'FAIL'} ${item.name}: ${JSON.stringify(item.actual)}`)
console.log(`REPORT ${path.relative(root, reportPath)}`)
if (!checks.every((item) => item.pass)) process.exitCode = 1

if (cli.manifest) {
  const manifestPath = path.resolve(root, String(cli.manifest))
  const manifest = JSON.parse(await readFile(manifestPath, 'utf8'))
  const observedMeasurements = manifest.readiness?.measurements || []
  const observedById = Object.fromEntries(observedMeasurements.map((measurement) => [measurement.id, measurement]))
  const runtimeMeasurementIds = unique(observedMeasurements.map((measurement) => measurement.id))
  const observedContentIds = manifest.readiness?.contentIds || []
  const observedAssetKeys = manifest.readiness?.assetKeys || []
  const requiredRuntimeAssetKeys = assetKeys.filter((key) => !permittedAbsentRuntimeAssets.includes(key))
  const runtimeChecks = [
    check('runtime-capture-readiness', manifest.failures || [], []),
    check('runtime-width', manifest.readiness?.clientWidth, expected.referenceWidth),
    check('runtime-height', manifest.readiness?.scrollHeight, expected.referenceHeight),
    check('runtime-no-horizontal-overflow', manifest.readiness?.scrollWidth, expected.referenceWidth),
    check('runtime-section-order', manifest.readiness?.sections?.map((section) => section.id), canonicalSections),
    check('runtime-measurement-count', runtimeMeasurementIds.length, expected.measurements, { duplicates: observedMeasurements.length - runtimeMeasurementIds.length }),
    check('runtime-measurement-identity', [...runtimeMeasurementIds].sort(), [...measurementIds].sort()),
    check('runtime-content-count', observedContentIds.length, expected.content),
    check('runtime-content-identity', [...observedContentIds].sort(), [...contentIds].sort()),
    check('runtime-asset-count', observedAssetKeys.length, requiredRuntimeAssetKeys.length),
    check('runtime-asset-identity', [...observedAssetKeys].sort(), [...requiredRuntimeAssetKeys].sort(), { permittedAbsent: permittedAbsentRuntimeAssets }),
    check('runtime-faq-reference-state', manifest.readiness?.faqButtons?.map((button) => button.expanded), ['true', 'true', 'true']),
    check('runtime-testimonial-control-count', manifest.readiness?.testimonialButtons?.length, 2),
    check('runtime-testimonial-controls-disabled', manifest.readiness?.testimonialButtons?.map((button) => button.disabled), [true, true]),
  ]
  const measurements = measurementIds.map((id) => {
    const reference = expectedMeasurements[id]
    const observed = observedById[id] || null
    const signedDelta = observed ? {
      left: observed.left - reference.rectangle.x,
      top: observed.top - reference.rectangle.y,
      width: observed.width - reference.rectangle.width,
      height: observed.height - reference.rectangle.height,
      right: (observed.left + observed.width) - (reference.rectangle.x + reference.rectangle.width),
      bottom: (observed.top + observed.height) - (reference.rectangle.y + reference.rectangle.height),
    } : null
    return { ...reference, selector: observed?.selector || null, observed, signedDelta, status: observed ? 'requires-atomic-review' : 'missing-runtime-target' }
  })
  const runtimeReport = {
    schemaVersion: 1,
    generatedAt: new Date().toISOString(),
    iteration: manifest.iteration,
    manifest: path.relative(root, manifestPath),
    checks: runtimeChecks,
    measurements,
    categories: canonicalCategories.map((category) => ({ category, status: 'requires-atomic-review', acceptance: 'No aggregate closure permitted' })),
    runtimeAssetPolicy: { requiredKeys: requiredRuntimeAssetKeys.length, permittedAbsent: permittedAbsentRuntimeAssets, rationale: 'about.granola.scatter is a not-viable decorative trace retained inside the about.granola.packaging-bowl composite placeholder; it must not render as a duplicate standalone crop.' },
    summary: { passed: runtimeChecks.filter((item) => item.pass).length, failed: runtimeChecks.filter((item) => !item.pass).length, measurementRecords: measurements.length, acceptance: runtimeChecks.every((item) => item.pass) ? 'structural-runtime-valid' : 'runtime-incomplete' },
  }
  const runtimePath = path.join(reportsDirectory, `runtime-validation-1440-${manifest.iteration}.json`)
  await writeFile(runtimePath, `${JSON.stringify(runtimeReport, null, 2)}\n`)
  runtimeChecks.forEach((item) => console.log(`${item.pass ? 'PASS' : 'FAIL'} ${item.name}: ${JSON.stringify(item.actual)}`))
  console.log(`RUNTIME_REPORT ${path.relative(root, runtimePath)}`)
  if (!runtimeChecks.every((item) => item.pass)) process.exitCode = 1
}
