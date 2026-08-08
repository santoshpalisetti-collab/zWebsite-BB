import { spawnSync } from 'node:child_process'
import { access, mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import process from 'node:process'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const args = Object.fromEntries(process.argv.slice(2).map((value) => {
  const [key, ...rest] = value.replace(/^--/, '').split('=')
  return [key, rest.length ? rest.join('=') : true]
}))
const iteration = String(args.iteration || 'i01')
if (!/^i\d{2}$/.test(iteration)) throw new Error('Use --iteration=iNN')
const artifactRoot = path.resolve(root, String(args['artifact-root'] || 'artifacts/phase-2'))

const reference = path.join(root, 'Webpage.png')
const render = path.join(artifactRoot, `baseline/${iteration}/render-1440-full-${iteration}.png`)
const overlays = path.join(artifactRoot, 'overlays', iteration)
const diffs = path.join(artifactRoot, 'diffs', iteration)
const reports = path.join(artifactRoot, 'reports')
const manifestPath = path.join(reports, `comparison-1440-${iteration}.json`)

const existingPaths = async (paths) => {
  const checks = await Promise.all(paths.map(async (candidate) => {
    try {
      await access(candidate)
      return candidate
    } catch (error) {
      if (error.code === 'ENOENT') return null
      throw error
    }
  }))
  return checks.filter(Boolean)
}

const collisions = await existingPaths([overlays, diffs, manifestPath])
if (collisions.length) {
  throw new Error(`Refusing to overwrite comparison evidence for ${iteration}; existing output collision(s): ${collisions.map((candidate) => path.relative(root, candidate)).join(', ')}`)
}

await Promise.all([mkdir(overlays, { recursive: true }), mkdir(diffs, { recursive: true }), mkdir(reports, { recursive: true })])

const sectionBounds = {
  full: [0, 7820], announcement: [0, 60], 'site-header': [60, 116], hero: [176, 749], about: [925, 784],
  purpose: [1709, 1941], 'brand-ticker': [3650, 61], products: [3711, 1434], testimonials: [5145, 645],
  'featured-product': [5790, 810], faq: [6600, 814], 'site-footer': [7414, 406],
}

const python = String.raw`
import hashlib, json, os, sys
from PIL import Image, ImageChops, ImageEnhance, ImageFilter, ImageOps

reference_path, render_path, overlay_dir, diff_dir, iteration, bounds_json = sys.argv[1:]
bounds = json.loads(bounds_json)
reference = Image.open(reference_path).convert('RGBA')
render = Image.open(render_path).convert('RGBA')
report = {'schemaVersion': 1, 'iteration': iteration, 'referenceDimensions': list(reference.size), 'renderDimensions': list(render.size), 'scopes': {}, 'policy': 'No aggregate metric is an acceptance criterion.'}

def digest(path):
    with open(path, 'rb') as handle: return hashlib.sha256(handle.read()).hexdigest()

for scope, (y, height) in bounds.items():
    ref_crop = reference.crop((0, y, 1440, y + height))
    render_crop = Image.new('RGBA', (1440, height), (0,0,0,0))
    available = render.crop((0, y, min(1440, render.width), min(y + height, render.height))) if y < render.height else None
    if available: render_crop.paste(available, (0,0))
    ref_path = os.path.join(diff_dir, f'reference-1440-{scope}.png')
    render_path_scope = os.path.join(diff_dir, f'render-aligned-1440-{scope}-{iteration}.png')
    overlay_path = os.path.join(overlay_dir, f'overlay-1440-{scope}-{iteration}.png')
    diff_path = os.path.join(diff_dir, f'diff-1440-{scope}-{iteration}.png')
    heatmap_path = os.path.join(diff_dir, f'heatmap-1440-{scope}-{iteration}.png')
    edge_path = os.path.join(diff_dir, f'edge-diff-1440-{scope}-{iteration}.png')
    ref_crop.save(ref_path)
    render_crop.save(render_path_scope)
    Image.blend(ref_crop, render_crop, 0.5).save(overlay_path)
    difference = ImageChops.difference(ref_crop.convert('RGB'), render_crop.convert('RGB'))
    difference.save(diff_path)
    ImageEnhance.Contrast(difference).enhance(6).save(heatmap_path)
    ref_edge = ImageOps.grayscale(ref_crop).filter(ImageFilter.FIND_EDGES)
    render_edge = ImageOps.grayscale(render_crop).filter(ImageFilter.FIND_EDGES)
    ImageChops.difference(ref_edge, render_edge).save(edge_path)
    bbox = difference.getbbox()
    changed_mask = difference.convert('L').point(lambda value: 255 if value else 0)
    changed_histogram = changed_mask.histogram()
    changed_pixels = sum(changed_histogram[1:])
    report['scopes'][scope] = {
      'referenceBounds': {'x':0,'y':y,'width':1440,'height':height},
      'differenceBounds': list(bbox) if bbox else None,
      'differenceChannelExtrema': [list(extrema) for extrema in difference.getextrema()],
      'changedPixels': changed_pixels,
      'totalPixels': 1440 * height,
      'pixelIdentical': bbox is None,
      'artifacts': {key: {'path': os.path.relpath(value, os.getcwd()), 'sha256': digest(value)} for key, value in {'reference':ref_path,'alignedRender':render_path_scope,'overlay':overlay_path,'absoluteDiff':diff_path,'heatmap':heatmap_path,'edgeDiff':edge_path}.items()},
      'acceptance': 'requires atomic category and measurement review'
    }
print(json.dumps(report))
`

const result = spawnSync('python3', ['-c', python, reference, render, overlays, diffs, iteration, JSON.stringify(sectionBounds)], { cwd: root, encoding: 'utf8', maxBuffer: 20 * 1024 * 1024 })
if (result.status !== 0) throw new Error(result.stderr || `Comparison exited ${result.status}`)
const report = JSON.parse(result.stdout)
await writeFile(manifestPath, `${JSON.stringify(report, null, 2)}\n`)
console.log(`REPORT ${path.relative(root, manifestPath)}`)
console.log('NOTICE image artifacts are diagnostic evidence; no aggregate pass was calculated')
