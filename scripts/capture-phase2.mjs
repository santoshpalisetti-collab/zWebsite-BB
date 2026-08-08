import { createHash } from 'node:crypto'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { access, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { createServer } from 'node:net'
import os from 'node:os'
import path from 'node:path'
import process from 'node:process'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const args = Object.fromEntries(process.argv.slice(2).map((value) => {
  const [key, ...rest] = value.replace(/^--/, '').split('=')
  return [key, rest.length ? rest.join('=') : true]
}))
const url = String(args.url || 'http://127.0.0.1:4173/')
const iteration = String(args.iteration || 'i01')
if (!/^i\d{2}$/.test(iteration)) throw new Error('Use --iteration=iNN, for example --iteration=i01')
const artifactRoot = path.resolve(root, String(args['artifact-root'] || 'artifacts/phase-2'))

const chromeCandidates = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
].filter(Boolean)
const chromePath = String(args.chrome || chromeCandidates[0])
const baselineDirectory = path.join(artifactRoot, 'baseline', iteration)
const sectionsDirectory = path.join(artifactRoot, 'sections', iteration)
const reportsDirectory = path.join(artifactRoot, 'reports')
const manifestPath = path.join(reportsDirectory, `capture-manifest-1440-${iteration}.json`)
const readinessPath = path.join(reportsDirectory, `readiness-1440-${iteration}.json`)
const referencePath = path.join(root, 'Webpage.png')
const expectedReferenceHash = '3e1aa4b93d48b97524f1f8bac6a013d6cec468f57cdbf0ce2b209469f0f368fd'
const sha256 = (buffer) => createHash('sha256').update(buffer).digest('hex')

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

const sectionBounds = Object.freeze({
  announcement: [0, 60], 'site-header': [60, 116], hero: [176, 749], about: [925, 784],
  purpose: [1709, 1941], 'brand-ticker': [3650, 61], products: [3711, 1434],
  testimonials: [5145, 645], 'featured-product': [5790, 810], faq: [6600, 814], 'site-footer': [7414, 406],
})

const getFreePort = () => new Promise((resolve, reject) => {
  const server = createServer()
  server.once('error', reject)
  server.listen(0, '127.0.0.1', () => {
    const { port } = server.address()
    server.close(() => resolve(port))
  })
})

const waitForEndpoint = async (endpoint, attempts = 100) => {
  for (let index = 0; index < attempts; index += 1) {
    try {
      const response = await fetch(endpoint)
      if (response.ok) return response.json()
    } catch {}
    await new Promise((resolve) => setTimeout(resolve, 100))
  }
  throw new Error(`Chrome endpoint did not become ready: ${endpoint}`)
}

const removeProfileWithRetry = async (profilePath) => {
  let lastError
  for (let attempt = 1; attempt <= 8; attempt += 1) {
    try {
      await rm(profilePath, { recursive: true, force: true, maxRetries: 2, retryDelay: 100 })
      return
    } catch (error) {
      lastError = error
      if (!['EBUSY', 'ENOTEMPTY', 'EPERM'].includes(error.code)) throw error
      await new Promise((resolve) => setTimeout(resolve, attempt * 150))
    }
  }
  throw lastError
}

class CdpClient {
  constructor(webSocketUrl) {
    this.socket = new WebSocket(webSocketUrl)
    this.sequence = 0
    this.pending = new Map()
    this.events = []
  }
  async open() {
    await new Promise((resolve, reject) => {
      this.socket.addEventListener('open', resolve, { once: true })
      this.socket.addEventListener('error', reject, { once: true })
    })
    this.socket.addEventListener('message', ({ data }) => {
      const message = JSON.parse(data)
      if (message.id && this.pending.has(message.id)) {
        const { resolve, reject } = this.pending.get(message.id)
        this.pending.delete(message.id)
        if (message.error) reject(new Error(`${message.error.message}: ${JSON.stringify(message.error.data || '')}`))
        else resolve(message.result)
      } else if (message.method) this.events.push(message)
    })
  }
  send(method, params = {}) {
    const id = ++this.sequence
    this.socket.send(JSON.stringify({ id, method, params }))
    return new Promise((resolve, reject) => this.pending.set(id, { resolve, reject }))
  }
  close() { this.socket.close() }
}

const evaluate = async (client, expression, awaitPromise = true) => {
  const result = await client.send('Runtime.evaluate', { expression, awaitPromise, returnByValue: true })
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.text || 'Runtime evaluation failed')
  return result.result.value
}

const collisions = await existingPaths([baselineDirectory, sectionsDirectory, manifestPath, readinessPath])
if (collisions.length) {
  throw new Error(`Refusing to overwrite capture evidence for ${iteration}; existing output collision(s): ${collisions.map((candidate) => path.relative(root, candidate)).join(', ')}`)
}

await Promise.all([mkdir(baselineDirectory, { recursive: true }), mkdir(sectionsDirectory, { recursive: true }), mkdir(reportsDirectory, { recursive: true })])
const referenceBuffer = await readFile(referencePath)
if (sha256(referenceBuffer) !== expectedReferenceHash) throw new Error('Reference checksum mismatch; capture aborted')

const port = await getFreePort()
const profile = await mkdtemp(path.join(os.tmpdir(), 'phase2-chrome-'))
const chrome = spawn(chromePath, [
  '--headless=new', `--remote-debugging-port=${port}`, '--remote-debugging-address=127.0.0.1',
  `--user-data-dir=${profile}`, '--disable-background-networking', '--disable-component-update',
  '--disable-default-apps', '--disable-extensions', '--disable-features=Translate,BackForwardCache',
  '--disable-sync', '--hide-scrollbars', '--metrics-recording-only', '--mute-audio', '--no-first-run',
  '--no-default-browser-check', '--force-color-profile=srgb', '--window-size=1440,900', 'about:blank',
], { stdio: ['ignore', 'pipe', 'pipe'] })

let client
try {
  const version = await waitForEndpoint(`http://127.0.0.1:${port}/json/version`)
  const created = await fetch(`http://127.0.0.1:${port}/json/new?${encodeURIComponent(url)}`, { method: 'PUT' }).then((response) => response.json())
  client = new CdpClient(created.webSocketDebuggerUrl)
  await client.open()
  await Promise.all([
    client.send('Page.enable'), client.send('Runtime.enable'), client.send('Network.enable'),
    client.send('Log.enable'), client.send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false }),
    client.send('Emulation.setTimezoneOverride', { timezoneId: 'Asia/Kolkata' }),
    client.send('Emulation.setLocaleOverride', { locale: 'en-IN' }),
    client.send('Emulation.setEmulatedMedia', { media: 'screen', features: [{ name: 'prefers-color-scheme', value: 'light' }, { name: 'prefers-reduced-motion', value: 'reduce' }] }),
  ])
  await client.send('Page.addScriptToEvaluateOnNewDocument', { source: `
    (() => {
      const style = document.createElement('style');
      style.dataset.phase2Capture = 'true';
      style.textContent = '*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important;scroll-behavior:auto!important}html{scroll-behavior:auto!important}';
      document.addEventListener('DOMContentLoaded', () => document.head.append(style), { once: true });
    })();
  ` })
  await client.send('Page.navigate', { url })
  await new Promise((resolve) => setTimeout(resolve, 1000))
  await evaluate(client, `new Promise((resolve, reject) => {
    const timeout = setTimeout(() => reject(new Error('readiness timeout')), 30000);
    const ready = async () => {
      if (document.readyState !== 'complete') return setTimeout(ready, 100);
      await document.fonts.ready;
      const images = [...document.images];
      await Promise.all(images.map((image) => image.complete ? Promise.resolve() : new Promise((done) => { image.addEventListener('load', done, {once:true}); image.addEventListener('error', done, {once:true}); })));
      clearTimeout(timeout); resolve(true);
    }; ready();
  })`)
  await evaluate(client, 'scrollTo(0,0); true')
  await new Promise((resolve) => setTimeout(resolve, 250))

  const readiness = await evaluate(client, `(() => {
    const images = [...document.images].map((image) => ({src:image.currentSrc || image.src, complete:image.complete, width:image.naturalWidth, height:image.naturalHeight, assetKey:image.dataset.assetKey || null}));
    const sections = ${JSON.stringify(Object.keys(sectionBounds))}.map((id) => { const element=document.getElementById(id); if(!element) return {id,missing:true}; const rect=element.getBoundingClientRect(); return {id,left:rect.left,top:rect.top+scrollY,width:rect.width,height:rect.height}; });
    const measurements = [...document.querySelectorAll('[data-measurement-id],[data-measurement-ids]')].flatMap((element) => { const rect=element.getBoundingClientRect(); const values=(element.dataset.measurementIds || element.dataset.measurementId || '').split(/\\s+/).filter(Boolean); return values.map((id)=>({id,selector:element.dataset.measurementIds?'[data-measurement-ids~="'+id+'"]':'[data-measurement-id="'+id+'"]',left:rect.left+scrollX,top:rect.top+scrollY,width:rect.width,height:rect.height,grouped:Boolean(element.dataset.measurementIds)})); });
    const contentIds=[...document.querySelectorAll('[data-content-id],[data-content-ids]')].flatMap((element)=>(element.dataset.contentIds || element.dataset.contentId || '').split(/\\s+/)).filter(Boolean);
    const assetKeys=[...document.querySelectorAll('[data-asset-key]')].map((element)=>element.dataset.assetKey);
    const faqButtons=[...document.querySelectorAll('#faq button[aria-expanded]')].map((button)=>({expanded:button.getAttribute('aria-expanded'),disabled:button.disabled}));
    const testimonialButtons=[...document.querySelectorAll('#testimonials button')].map((button)=>({label:button.getAttribute('aria-label')||button.textContent.trim(),disabled:button.disabled}));
    return {devicePixelRatio,innerWidth,outerWidth,scrollX,scrollY,clientWidth:document.documentElement.clientWidth,scrollWidth:document.documentElement.scrollWidth,scrollHeight:document.documentElement.scrollHeight,bodyWidth:document.body.getBoundingClientRect().width,fontsStatus:document.fonts.status,images,sections,measurements,contentIds:[...new Set(contentIds)],assetKeys:[...new Set(assetKeys)],faqButtons,testimonialButtons,title:document.title,url:location.href};
  })()`)

  const failures = []
  if (readiness.innerWidth !== 1440 || readiness.clientWidth !== 1440 || readiness.devicePixelRatio !== 1) failures.push('viewport-contract')
  if (readiness.scrollWidth !== 1440) failures.push('horizontal-overflow')
  if (readiness.fontsStatus !== 'loaded') failures.push('fonts-not-loaded')
  if (readiness.images.some((image) => !image.complete || !image.width || !image.height)) failures.push('image-readiness')
  if (readiness.sections.some((section) => section.missing)) failures.push('missing-sections')
  const consoleProblems = client.events.filter((event) => ['Runtime.exceptionThrown', 'Log.entryAdded'].includes(event.method) && (event.method !== 'Log.entryAdded' || ['error', 'warning'].includes(event.params.entry.level)))
  const rawFailedRequests = client.events.filter((event) => event.method === 'Network.loadingFailed')
  const ignoredNetworkFailures = rawFailedRequests.filter((event) => {
    const failure = event.params || {}
    return failure.type === 'Document'
      && failure.canceled === true
      && failure.errorText === 'net::ERR_ABORTED'
      && readiness.url === url
      && readiness.clientWidth === 1440
      && readiness.scrollHeight > 0
  })
  const ignoredRequestIds = new Set(ignoredNetworkFailures.map((event) => event.params.requestId))
  const failedRequests = rawFailedRequests.filter((event) => !ignoredRequestIds.has(event.params.requestId))
  if (consoleProblems.length) failures.push('console-errors-or-warnings')
  if (failedRequests.length) failures.push('failed-network-requests')

  const layout = await client.send('Page.getLayoutMetrics')
  const contentHeight = Math.ceil(layout.cssContentSize.height)
  const fullScreenshot = await client.send('Page.captureScreenshot', { format: 'png', fromSurface: true, captureBeyondViewport: true, clip: { x: 0, y: 0, width: 1440, height: contentHeight, scale: 1 } })
  const fullBuffer = Buffer.from(fullScreenshot.data, 'base64')
  const fullPath = path.join(baselineDirectory, `render-1440-full-${iteration}.png`)
  await writeFile(fullPath, fullBuffer)

  const sectionArtifacts = {}
  for (const [section, [y, height]] of Object.entries(sectionBounds)) {
    const screenshot = await client.send('Page.captureScreenshot', { format: 'png', fromSurface: true, captureBeyondViewport: true, clip: { x: 0, y, width: 1440, height, scale: 1 } })
    const buffer = Buffer.from(screenshot.data, 'base64')
    const outputPath = path.join(sectionsDirectory, `render-1440-${section}-${iteration}.png`)
    await writeFile(outputPath, buffer)
    sectionArtifacts[section] = { path: path.relative(root, outputPath), sha256: sha256(buffer), referenceBounds: { x: 0, y, width: 1440, height } }
  }

  const manifest = {
    schemaVersion: 1, iteration, generatedAt: new Date().toISOString(), acceptance: failures.length ? 'capture-produced-readiness-failed' : 'capture-ready', failures,
    environment: { browser: version.Browser, protocolVersion: version['Protocol-Version'], userAgent: version['User-Agent'], os: `${os.platform()} ${os.release()} ${os.arch()}`, mode: 'headless-new', chromePath, url, viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, zoom: '100%', locale: 'en-IN', timezone: 'Asia/Kolkata', colorScheme: 'light', reducedMotion: 'reduce', scrollbarPolicy: 'hidden', captureBeyondViewport: true },
    reference: { path: 'Webpage.png', width: 1440, height: 7820, sha256: sha256(referenceBuffer) },
    render: { path: path.relative(root, fullPath), width: 1440, height: contentHeight, sha256: sha256(fullBuffer) },
    readiness, consoleProblems, failedRequests, ignoredNetworkFailures, sections: sectionArtifacts,
    warning: 'This capture is evidence input only; it does not establish aggregate or pixel-level acceptance.',
  }
  await writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`)
  await writeFile(readinessPath, `${JSON.stringify({ iteration, generatedAt: manifest.generatedAt, acceptance: manifest.acceptance, failures, readiness, consoleProblems, failedRequests, ignoredNetworkFailures }, null, 2)}\n`)
  console.log(`RENDER ${path.relative(root, fullPath)}`)
  console.log(`MANIFEST ${path.relative(root, manifestPath)}`)
  console.log(`READINESS ${manifest.acceptance}`)
  if (failures.length) process.exitCode = 1
} finally {
  client?.close()
  if (chrome.exitCode === null && chrome.signalCode === null) chrome.kill('SIGTERM')
  if (chrome.exitCode === null && chrome.signalCode === null) {
    await Promise.race([once(chrome, 'exit'), new Promise((resolve) => setTimeout(resolve, 3000))])
  }
  if (chrome.exitCode === null && chrome.signalCode === null) {
    chrome.kill('SIGKILL')
    await Promise.race([once(chrome, 'exit'), new Promise((resolve) => setTimeout(resolve, 1000))])
  }
  await removeProfileWithRetry(profile)
}
