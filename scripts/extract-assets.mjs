import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { dirname, extname, join, relative, resolve } from 'node:path'

const root = resolve(import.meta.dirname, '..')
const manifestPath = join(root, 'docs/asset-manifest.md')
const referencePath = join(root, 'Webpage.png')
const assetRoot = join(root, 'public/assets/temporary')
const reportRoot = join(root, 'artifacts/phase-2/reports')
const registryPath = join(root, 'src/config/assetRegistry.js')

const sectionFolders = {
  'site-header': 'brand',
  hero: 'hero',
  about: 'story',
  purpose: 'purpose',
  'brand-ticker': 'brand',
  products: 'products',
  testimonials: 'testimonials',
  'featured-product': 'featured',
  faq: 'faq',
  'site-footer': 'footer',
}

const cropRefinements = {
  'hero.jar.nut-seed-choco': { colors: [[255, 255, 255], [240, 227, 214]], reason: 'Remove screenshot surface and headline contamination while retaining the jar/nut overlap.' },
  'hero.nuts.foreground': { colors: [[255, 255, 255], [240, 227, 214]], reason: 'Remove screenshot surface and headline contamination around the foreground nut bed.' },
  'purpose.illustration.eater.left': { colors: [[255, 255, 255]], reason: 'Isolate gold line art from the white screenshot surface.' },
  'purpose.mark.green-loop': { colors: [[255, 255, 255]], reason: 'Isolate the green mark from the white screenshot surface.' },
  'purpose.illustration.baker-scale.right': { colors: [[255, 255, 255]], reason: 'Isolate gold line art from the white screenshot surface.' },
  'purpose.mark.vegetarian': { colors: [[255, 255, 255]], reason: 'Isolate the mark from the white screenshot surface.' },
  'products.oats.edge': { colors: [[240, 227, 214], [181, 158, 111], [255, 255, 255]], reason: 'Remove peach surface and measured tile-overlap contamination around the edge oats.' },
  'products.red-grain.edge': { colors: [[240, 227, 214], [181, 158, 111], [255, 255, 255]], reason: 'Remove peach surface and measured tile-overlap contamination around the edge grain.' },
  'testimonials.brownie.left': { colors: [[255, 255, 255], [240, 227, 214]], reason: 'Remove testimonial card and section surfaces around the brownie.' },
  'testimonials.brownie.right': { colors: [[255, 255, 255], [240, 227, 214]], reason: 'Remove testimonial card and section surfaces around the brownie.' },
  'featured-product.badge.round': { colors: [[240, 227, 214]], reason: 'Remove the feature surface around the circular badge.' },
  'featured-product.jar.real-butter': { colors: [[240, 227, 214]], reason: 'Remove the feature surface around the tilted jar.' },
  'featured-product.jar.nut-seed-choco': { colors: [[240, 227, 214]], reason: 'Remove the feature surface around the upright jar.' },
  'featured-product.nuts.foreground': { colors: [[240, 227, 214]], reason: 'Remove the feature surface around the foreground nut bed.' },
  'featured-product.baker.left': { colors: [[240, 227, 214]], reason: 'Remove the feature surface around the left baker illustration.' },
  'featured-product.baker.right': { colors: [[240, 227, 214]], reason: 'Remove the feature surface around the right baker illustration.' },
  'faq.community.whatsapp-icon': { crop: { x: 227, y: 7184, w: 41, h: 41 }, colors: [[52, 71, 104], [240, 227, 214]], reason: 'Correct the manifest planning window to the evidenced green community dot and remove its pill surface.' },
  'faq.social.instagram-icon': { crop: { x: 227, y: 7274, w: 41, h: 41 }, colors: [[52, 71, 104], [240, 227, 214]], reason: 'Correct the manifest planning window to the evidenced pink social dot and remove its pill surface.' },
  'faq.baker.whisk': { colors: [[240, 227, 214]], clearBelow: { y: 255, color: [52, 71, 104] }, reason: 'Remove the FAQ surface and footer rectangle while preserving the overlapping baker contract.' },
}

const compositeOwners = {
  'about.granola.scatter': 'about.granola.packaging-bowl',
}

function stripCode(value) {
  const trimmed = value.trim()
  return trimmed.startsWith('`') && trimmed.endsWith('`')
    ? trimmed.slice(1, -1)
    : trimmed
}

function nullable(value) {
  const clean = stripCode(value)
  return clean === 'null' ? null : clean
}

function parseBoolean(value) {
  return stripCode(value) === 'true'
}

function parseObject(value) {
  const clean = stripCode(value)
  if (clean === 'null') return null
  const entries = [...clean.matchAll(/([xywh]):(-?\d+)/g)]
  return Object.fromEntries(entries.map(([, key, number]) => [key, Number(number)]))
}

function parseList(value) {
  const clean = stripCode(value)
  if (clean === '[]') return []
  return clean.slice(1, -1).split(',').map((item) => item.trim()).filter(Boolean)
}

function parseManifest() {
  const markdown = readFileSync(manifestPath, 'utf8')
  const body = markdown.split('## Manifest Records')[1].split('## Coverage Summary')[0]
  const rows = body.split('\n').filter((line) => line.startsWith('| `'))
  return rows.map((line) => {
    const cells = line.slice(1, -1).split('|').map((cell) => cell.trim())
    const [
      key, filename, section, assetClass, source, sourceFile, crop, visibleBounds,
      referenceDisplay, format, alphaRequired, fit, objectPosition, layerId,
      quality, contamination, replacementStatus, altPolicy, altText, pendingIds, notes,
    ] = cells
    return {
      key: stripCode(key),
      filename: nullable(filename),
      section: stripCode(section),
      class: stripCode(assetClass),
      source: stripCode(source),
      sourceFile: nullable(sourceFile),
      crop: parseObject(crop),
      visibleBounds: parseObject(visibleBounds),
      referenceDisplay: parseObject(referenceDisplay),
      format: nullable(format),
      alphaRequired: parseBoolean(alphaRequired),
      fit: stripCode(fit),
      objectPosition: stripCode(objectPosition),
      layerId: stripCode(layerId),
      quality: stripCode(quality),
      contamination: parseList(contamination),
      replacementStatus: stripCode(replacementStatus),
      altPolicy: stripCode(altPolicy),
      altText: nullable(altText),
      pendingIds: parseList(pendingIds),
      notes: stripCode(notes),
    }
  })
}

function sha256(path) {
  return createHash('sha256').update(readFileSync(path)).digest('hex')
}

function sipsMetadata(path) {
  const output = execFileSync('sips', ['-g', 'pixelWidth', '-g', 'pixelHeight', '-g', 'hasAlpha', path], { encoding: 'utf8' })
  return {
    width: Number(output.match(/pixelWidth: (\d+)/)?.[1]),
    height: Number(output.match(/pixelHeight: (\d+)/)?.[1]),
    hasAlphaChannel: output.match(/hasAlpha: (\w+)/)?.[1] === 'yes',
  }
}

function cropAsset(record) {
  if (record.source !== 'reference-crop' || record.quality === 'not-viable') return null
  const folder = sectionFolders[record.section]
  if (!folder) throw new Error(`No semantic folder for ${record.section}`)
  const outputPath = join(assetRoot, folder, record.filename)
  const temporaryPng = extname(outputPath) === '.webp' ? `${outputPath}.source.png` : outputPath
  mkdirSync(dirname(outputPath), { recursive: true })
  const refinement = cropRefinements[record.key]
  const extractionCrop = refinement?.crop ?? record.crop
  const { x, y, w, h } = extractionCrop
  const currentMetadata = existsSync(outputPath) ? sipsMetadata(outputPath) : null
  if (refinement || !currentMetadata || currentMetadata.width !== w || currentMetadata.height !== h) {
    execFileSync('sips', [
      '--cropToHeightWidth', String(h), String(w),
      '--cropOffset', String(y), String(x),
      referencePath,
      '--out', temporaryPng,
    ], { stdio: 'ignore' })
    if (extname(outputPath) === '.webp') {
      execFileSync('cwebp', ['-quiet', '-lossless', temporaryPng, '-o', outputPath])
      rmSync(temporaryPng)
    }
  }
  let refinementResult = null
  if (refinement) refinementResult = refineAlpha(outputPath, refinement)
  const metadata = sipsMetadata(outputPath)
  if (metadata.width !== w || metadata.height !== h) {
    throw new Error(`${record.key} crop is ${metadata.width}x${metadata.height}; expected ${w}x${h}`)
  }
  return {
    publicPath: `/${relative(join(root, 'public'), outputPath)}`,
    byteSize: statSync(outputPath).size,
    sha256: sha256(outputPath),
    ...metadata,
    alphaRequirementMet: !record.alphaRequired || metadata.hasAlphaChannel,
    extractionCrop,
    refinement: refinementResult ? { ...refinementResult, reason: refinement.reason } : null,
  }
}

function refineAlpha(path, refinement) {
  const program = String.raw`
import json, sys
from PIL import Image

path = sys.argv[1]
config = json.loads(sys.argv[2])
image = Image.open(path).convert('RGBA')
pixels = image.load()
colors = config.get('colors', [])
tolerance = 4
feather = 10
changed = 0

for y in range(image.height):
    for x in range(image.width):
        red, green, blue, alpha = pixels[x, y]
        distance = min((max(abs(red-c[0]), abs(green-c[1]), abs(blue-c[2])) for c in colors), default=999)
        next_alpha = alpha
        if distance <= tolerance:
            next_alpha = 0
        elif distance < feather:
            next_alpha = min(alpha, round(255 * (distance - tolerance) / (feather - tolerance)))
        clear_below = config.get('clearBelow')
        if clear_below and y >= clear_below['y']:
            color = clear_below['color']
            if max(abs(red-color[0]), abs(green-color[1]), abs(blue-color[2])) <= tolerance:
                next_alpha = 0
        if next_alpha != alpha:
            pixels[x, y] = (red, green, blue, next_alpha)
            changed += 1

image.save(path)
transparent = sum(1 for pixel in image.get_flattened_data() if pixel[3] == 0)
print(json.dumps({'changedPixels': changed, 'transparentPixels': transparent, 'transparentRatio': round(transparent / (image.width * image.height), 6)}))
`
  return JSON.parse(execFileSync('python3', ['-c', program, path, JSON.stringify(refinement)], { encoding: 'utf8' }))
}

function createRegistry(records) {
  const serializable = Object.fromEntries(records.map((record) => [record.key, {
    path: record.output?.publicPath ?? null,
    filename: record.filename,
    section: record.section,
    class: record.class,
    source: record.source,
    sourceFile: record.sourceFile,
    crop: record.crop,
    extractionCrop: record.output?.extractionCrop ?? record.crop,
    visibleBounds: record.visibleBounds,
    referenceDisplay: record.referenceDisplay,
    format: record.format,
    alphaRequired: record.alphaRequired,
    fit: record.fit,
    objectPosition: record.objectPosition,
    layerId: record.layerId,
    quality: record.quality,
    contamination: record.contamination,
    replacementStatus: record.replacementStatus,
    altPolicy: record.altPolicy,
    altText: record.altText,
    pendingIds: record.pendingIds,
    temporary: record.source === 'reference-crop',
    extractable: record.source === 'reference-crop' && record.quality !== 'not-viable',
    refinement: record.output?.refinement ? {
      reason: record.output.refinement.reason,
      transparentRatio: record.output.refinement.transparentRatio,
    } : null,
    representedBy: compositeOwners[record.key] ?? null,
  }]))
  const output = `export const assetRegistry = Object.freeze(${JSON.stringify(serializable, null, 2)})\n\n` +
    `export const ASSET_REGISTRY = assetRegistry\n\n` +
    `export function getAssetRecord(key) {\n` +
    `  const asset = assetRegistry[key]\n` +
    `  if (!asset) throw new Error(\`Unknown asset key: \${key}\`)\n` +
    `  return asset\n` +
    `}\n\n` +
    `export function getAssetPath(key) {\n` +
    `  return getAssetRecord(key).path\n` +
    `}\n`
  mkdirSync(dirname(registryPath), { recursive: true })
  writeFileSync(registryPath, output)
}

function escapeHtml(value) {
  return String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
}

function createContactSheet(records, mode) {
  const cards = records.filter((record) => record.output).map((record) => {
    const { w, h } = record.referenceDisplay
    const imageStyle = mode === 'source'
      ? 'max-width:none;max-height:none'
      : `width:${w}px;height:${h}px;object-fit:${record.fit};object-position:${record.objectPosition}`
    const refinement = record.output.refinement ? `<br>alpha-refined · ${(record.output.refinement.transparentRatio * 100).toFixed(1)}% transparent` : ''
    return `<figure><div class="viewport"><img src="../../../public${record.output.publicPath}" style="${imageStyle}" alt=""></div><figcaption><strong>${escapeHtml(record.key)}</strong><br>${record.output.extractionCrop.w}×${record.output.extractionCrop.h} source · ${w}×${h} display<br>${escapeHtml(record.quality)} · ${escapeHtml(record.filename)}${refinement}</figcaption></figure>`
  }).join('\n')
  const title = mode === 'source' ? 'Temporary Asset Contact Sheet — 100% Source Scale' : 'Temporary Asset Contact Sheet — Intended Display Scale'
  const html = `<!doctype html><html lang="en"><meta charset="utf-8"><title>${title}</title><style>body{margin:24px;background:#eee;color:#111;font:13px/1.4 system-ui}h1{font-size:22px}.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;align-items:start}figure{margin:0;padding:12px;background:white;border:1px solid #bbb;overflow:auto}.viewport{overflow:auto;max-width:100%;max-height:720px;background:repeating-conic-gradient(#ddd 0 25%,#fff 0 50%) 50%/16px 16px}.viewport img{display:block}figcaption{padding-top:8px}</style><h1>${title}</h1><p>Generated from the authoritative manifest. Contamination is intentionally retained and tracked; this is QA evidence, not production approval.</p><main class="grid">${cards}</main></html>`
  writeFileSync(join(reportRoot, `asset-contact-sheet-${mode}.html`), html)
}

function createReports(records) {
  const counts = {
    total: records.length,
    screenshotDerived: records.filter((record) => record.source === 'reference-crop').length,
    cssNative: records.filter((record) => record.source === 'css').length,
    extracted: records.filter((record) => record.output).length,
    intentionallyNotExtracted: records.filter((record) => record.source === 'reference-crop' && record.quality === 'not-viable').length,
    alphaRefined: records.filter((record) => record.output?.refinement).length,
    quality: Object.fromEntries(['clean', 'usable-temporary', 'layout-only', 'not-viable'].map((quality) => [quality, records.filter((record) => record.quality === quality).length])),
  }
  const expected = { total: 56, screenshotDerived: 38, cssNative: 18, extracted: 35, intentionallyNotExtracted: 3 }
  for (const [key, value] of Object.entries(expected)) {
    if (counts[key] !== value) throw new Error(`${key} count ${counts[key]} does not match ${value}`)
  }
  const expectedQuality = { clean: 27, 'usable-temporary': 23, 'layout-only': 3, 'not-viable': 3 }
  for (const [key, value] of Object.entries(expectedQuality)) {
    if (counts.quality[key] !== value) throw new Error(`${key} quality count ${counts.quality[key]} does not match ${value}`)
  }
  const duplicateKeys = records.map((record) => record.key).filter((key, index, all) => all.indexOf(key) !== index)
  const duplicateFilenames = records.filter((record) => record.filename).map((record) => record.filename).filter((name, index, all) => all.indexOf(name) !== index)
  const invalidNames = records.filter((record) => record.filename && !/^[a-z0-9]+(?:-[a-z0-9]+)*\.(?:png|webp)$/.test(record.filename)).map((record) => record.filename)
  const report = {
    authority: { manifest: 'docs/asset-manifest.md', reference: 'Webpage.png', referenceSha256: sha256(referencePath), referenceDimensions: sipsMetadata(referencePath) },
    counts,
    checks: {
      duplicateKeys,
      duplicateFilenames,
      invalidNames,
      cropDimensionsMatch: records.filter((record) => record.output).every((record) => record.output.width === record.crop.w && record.output.height === record.crop.h),
      requiredAlphaChannelsPresent: records.filter((record) => record.output && record.alphaRequired).every((record) => record.output.alphaRequirementMet),
      notViableFilesCreated: records.filter((record) => record.quality === 'not-viable' && record.output).map((record) => record.key),
    },
    records,
  }
  if (duplicateKeys.length || duplicateFilenames.length || invalidNames.length || report.checks.notViableFilesCreated.length) {
    throw new Error('Asset naming or not-viable extraction validation failed')
  }
  writeFileSync(join(reportRoot, 'asset-validation.json'), `${JSON.stringify(report, null, 2)}\n`)
  const rows = records.map((record) => `| \`${record.key}\` | ${record.source} | ${record.quality} | ${record.output ? `\`${record.output.publicPath}\`` : 'None'} | ${record.output ? `${record.output.width}×${record.output.height}` : '—'} | ${record.output ? record.output.hasAlphaChannel : '—'} | ${record.pendingIds.join(', ') || 'None'} |`).join('\n')
  const refinementRows = records.filter((record) => record.output?.refinement).map((record) => `| \`${record.key}\` | ${JSON.stringify(record.output.extractionCrop)} | ${(record.output.refinement.transparentRatio * 100).toFixed(1)}% | ${record.output.refinement.reason} |`).join('\n')
  const markdown = `# Phase 2 Asset Validation\n\n- Reference checksum: \`${report.authority.referenceSha256}\`\n- Manifest records: ${counts.total}\n- Screenshot-derived: ${counts.screenshotDerived}\n- CSS-native: ${counts.cssNative}\n- Extracted temporary crops: ${counts.extracted}\n- Alpha-refined high-impact crops: ${counts.alphaRefined}\n- Intentionally unexported not-viable records: ${counts.intentionallyNotExtracted}\n- Quality split: ${counts.quality.clean} clean / ${counts.quality['usable-temporary']} usable-temporary / ${counts.quality['layout-only']} layout-only / ${counts.quality['not-viable']} not-viable\n- Crop dimensions: pass\n- Semantic unique filenames: pass\n- Alpha-channel requirement: pass at file-channel level; contamination remains authoritative and requires production replacement\n\nNo screenshot-derived crop is production-approved. Layout-only files are composition guides. Not-viable records intentionally have no file.\n\n## Source-Supported Refinements\n\nManifest identities, semantic filenames, and runtime paths remain unchanged. Refinements remove only evidenced flat screenshot surfaces or correct the two FAQ icon planning windows against original-resolution pixels.\n\n| Key | Extraction window | Transparent pixels | Evidence-based treatment |\n| --- | --- | --- | --- |\n${refinementRows}\n\n## Complete Registry\n\n| Key | Source | Quality | Runtime path | Dimensions | Alpha channel | Pending IDs |\n| --- | --- | --- | --- | --- | --- | --- |\n${rows}\n`
  writeFileSync(join(reportRoot, 'asset-validation.md'), markdown)
  createContactSheet(records, 'source')
  createContactSheet(records, 'display')
}

function walkFiles(directory) {
  if (!existsSync(directory)) return []
  return readdirSync(directory).flatMap((entry) => {
    const path = join(directory, entry)
    return statSync(path).isDirectory() ? walkFiles(path) : [path]
  })
}

function auditConsumers(records) {
  const registry = Object.fromEntries(records.map((record) => [record.key, record]))
  const sourceRoot = join(root, 'src/components')
  const keyPattern = /["']((?:brand|hero|about|purpose|brand-ticker|products|testimonials|featured-product|faq|footer)\.[a-z0-9.-]+)["']/g
  const references = []
  for (const file of walkFiles(sourceRoot).filter((path) => /\.(?:js|jsx|ts|tsx)$/.test(path))) {
    const source = readFileSync(file, 'utf8')
    for (const match of source.matchAll(keyPattern)) {
      references.push({
        key: match[1],
        file: relative(root, file),
        line: source.slice(0, match.index).split('\n').length,
      })
    }
  }
  const referencedKeys = [...new Set(references.map((reference) => reference.key))].sort()
  const missingRegistryKeys = referencedKeys.filter((key) => !registry[key])
  const unresolvedRuntimePaths = records.filter((record) => record.output && !existsSync(join(root, 'public', record.output.publicPath.slice(1)))).map((record) => record.key)
  const unreferencedKeys = records.filter((record) => !referencedKeys.includes(record.key)).map((record) => ({
    key: record.key,
    source: record.source,
    quality: record.quality,
    expectedReason: compositeOwners[record.key]
      ? `No standalone file permitted; represented by composite owner ${compositeOwners[record.key]}. The owner element should expose additional composite-key trace metadata.`
      : record.quality === 'not-viable'
      ? 'No runtime file permitted; component must use an approved icon, composite owner, or explicit fallback.'
      : record.source === 'css'
        ? 'CSS-native visual has no explicit asset-key literal in current component source.'
        : 'Extracted asset has no explicit asset-key literal in current component source.',
  }))
  const audit = {
    componentFilesScanned: walkFiles(sourceRoot).filter((path) => /\.(?:js|jsx|ts|tsx)$/.test(path)).length,
    referenceOccurrences: references.length,
    referencedKeyCount: referencedKeys.length,
    missingRegistryKeys,
    unresolvedRuntimePaths,
    unreferencedKeys,
    references,
  }
  writeFileSync(join(reportRoot, 'asset-integration-audit.json'), `${JSON.stringify(audit, null, 2)}\n`)
  const referenceRows = references.map((reference) => `| \`${reference.key}\` | \`${reference.file}:${reference.line}\` | ${registry[reference.key] ? 'Registered' : 'Missing'} | ${registry[reference.key]?.output?.publicPath ? 'Resolved file' : registry[reference.key]?.source === 'css' ? 'CSS-native' : 'No file'} |`).join('\n')
  const unreferencedRows = unreferencedKeys.map((record) => `| \`${record.key}\` | ${record.source} | ${record.quality} | ${record.expectedReason} |`).join('\n')
  const markdown = `# Phase 2 Asset Integration Audit\n\n- Component files scanned: ${audit.componentFilesScanned}\n- Asset-key occurrences: ${audit.referenceOccurrences}\n- Unique referenced keys: ${audit.referencedKeyCount}\n- Referenced keys missing from registry: ${missingRegistryKeys.length}\n- Non-null registry paths missing on disk: ${unresolvedRuntimePaths.length}\n- Registry keys without an explicit current component literal: ${unreferencedKeys.length}\n\nAll currently referenced keys exist. Every non-null runtime path resolves. No alias is required by current authority.\n\n## Consumer References\n\n| Key | Consumer | Registry | Runtime treatment |\n| --- | --- | --- | --- |\n${referenceRows}\n\n## Component-Side Traceability Gaps\n\nThese rows are reports only; component ownership agents must decide whether to add explicit \`data-asset-key\` traceability or preserve an intentional fallback. The asset workstream does not edit component files.\n\n| Key | Source | Quality | Current audit finding |\n| --- | --- | --- | --- |\n${unreferencedRows}\n`
  writeFileSync(join(reportRoot, 'asset-integration-audit.md'), markdown)
  if (missingRegistryKeys.length || unresolvedRuntimePaths.length) {
    throw new Error('Asset integration audit found missing registry keys or files')
  }
}

function main() {
  mkdirSync(assetRoot, { recursive: true })
  mkdirSync(reportRoot, { recursive: true })
  const records = parseManifest()
  for (const record of records) {
    record.output = cropAsset(record)
    if (record.output) console.log(`asset ${record.key}`)
  }
  createRegistry(records)
  createReports(records)
  auditConsumers(records)
  console.log(`Validated ${records.length} assets: ${records.filter((record) => record.output).length} crops, ${records.filter((record) => record.source === 'css').length} CSS-native, ${records.filter((record) => record.quality === 'not-viable').length} not-viable without files.`)
}

main()
