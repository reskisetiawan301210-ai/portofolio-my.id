import fs from 'node:fs'
import http from 'node:http'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { articlesData } from '../src/data/articlesData.js'
import { certificatesData } from '../src/data/certificatesData.js'
import { focusAreasData, projectsData } from '../src/data/portfolioData.js'
import omnisphereConfig from '../src/config/omnisphereConfig.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rootDir = path.resolve(__dirname, '..')
const distDir = path.join(rootDir, 'dist')
const vercelConfig = JSON.parse(fs.readFileSync(path.join(rootDir, 'vercel.json'), 'utf8'))

const expectedRoutes = [
  '/',
  '/profil',
  '/pendidikan',
  '/perjalanan',
  '/proyek',
  '/proyek/omnisphere',
  '/proyek/aura-global',
  '/proyek/lifehub-ai',
  '/proyek/nexus-ai-office',
  '/proyek/aleksa-robot-ai',
  '/layanan',
  '/layanan/website-bisnis-umkm',
  '/layanan/redesain-kustomisasi-web',
  '/layanan/seo-teknis-metadata-lokal',
  '/layanan/katalog-produk-menu-digital',
  '/sertifikat',
  '/blog',
  '/blog/profil-reski-setiawan-siswa-smkn-1-talaga-pplg-solo-developer',
  '/blog/membangun-lifehub-ai-personal-workspace-pwa',
  '/blog/arsitektur-nexus-ai-office-kantor-ai-multi-agent',
  '/blog/dari-arduino-ke-software-engineering-iot-cybersecurity',
  '/blog/pendidikan-pplg-smkn-1-talaga-belajar-coding',
  '/blog/optimasi-seo-teknis-google-ai-overviews',
  '/blog/siapa-reski-setiawan-profil-software-engineer-web-developer',
  '/blog/faq-reski-setiawan-pendidikan-proyek-keahlian',
  '/blog/cara-reski-setiawan-merancang-lifehub-ai-solo-developer',
  '/area-fokus/kecerdasan-buatan-agent',
  '/area-fokus/keamanan-siber-web',
  '/area-fokus/robotika-sistem-tertanam',
  '/kontak',
]

const expectedRedirects = [
  { source: '/tentang', status: 301, destination: '/profil' },
  { source: '/pengalaman', status: 301, destination: '/perjalanan' },
  { source: '/pengalaman/aura-global', status: 301, destination: '/proyek/aura-global' },
  { source: '/pengalaman/lifehub-ai', status: 301, destination: '/proyek/lifehub-ai' },
  { source: '/pengalaman/nexus-ai-office', status: 301, destination: '/proyek/nexus-ai-office' },
  { source: '/proyek/iot-embedded-automation', status: 301, destination: '/proyek/aleksa-robot-ai' },
]

const nonexistentPaths = [
  '/tidak-ada-xyz-999',
  '/blog/artikel-palsu',
  '/proyek/proyek-palsu',
  '/layanan/layanan-palsu',
  '/foo/bar/baz',
]

function contentTypeFor(filePath) {
  const ext = path.extname(filePath).toLowerCase()
  const types = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.xml': 'application/xml; charset=utf-8',
    '.webp': 'image/webp',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.svg': 'image/svg+xml',
    '.txt': 'text/plain; charset=utf-8',
  }
  return types[ext] || 'application/octet-stream'
}

function createVercelEmulationServer() {
  const redirectMap = new Map((vercelConfig.redirects || []).map((r) => [r.source, r]))
  const hasCatchAllRewrite = (vercelConfig.rewrites || []).some(
    (rw) => rw.source === '/(.*)' && rw.destination === '/index.html'
  )

  return http.createServer((req, res) => {
    const reqUrl = new URL(req.url || '/', 'http://127.0.0.1')
    const pathname = reqUrl.pathname

    // 1. Explicit redirects (Vercel checks redirects first)
    const directRedirect = redirectMap.get(pathname)
    if (directRedirect) {
      res.writeHead(directRedirect.statusCode || 301, { Location: directRedirect.destination })
      res.end()
      return
    }

    // 2. trailingSlash: false -> 308 redirect for non-root trailing slashes
    if (vercelConfig.trailingSlash === false && pathname.length > 1 && pathname.endsWith('/')) {
      const stripped = pathname.replace(/\/+$/, '') || '/'
      res.writeHead(308, { Location: stripped })
      res.end()
      return
    }

    // 3. Resolve static file or directory index.html inside dist/
    const relPath = pathname.replace(/^\/+/, '')
    const candidates = pathname === '/'
      ? [path.join(distDir, 'index.html')]
      : [
          path.join(distDir, relPath),
          path.join(distDir, relPath, 'index.html'),
          ...(vercelConfig.cleanUrls ? [path.join(distDir, `${relPath}.html`)] : []),
        ]

    for (const candidate of candidates) {
      if (candidate.startsWith(distDir) && fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
        res.writeHead(200, { 'Content-Type': contentTypeFor(candidate) })
        fs.createReadStream(candidate).pipe(res)
        return
      }
    }

    // 4. Catch-all SPA rewrite (only if present in vercel.json)
    if (hasCatchAllRewrite) {
      const indexHtml = path.join(distDir, 'index.html')
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })
      fs.createReadStream(indexHtml).pipe(res)
      return
    }

    // 5. Native 404.html fallback with HTTP 404
    const notFoundPath = path.join(distDir, '404.html')
    if (fs.existsSync(notFoundPath)) {
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' })
      fs.createReadStream(notFoundPath).pipe(res)
      return
    }

    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' })
    res.end('Not Found')
  })
}

console.log(`Checking ${expectedRoutes.length} expected sitemap routes in dist/...\n`)

let errorCount = 0
const report = []

for (const route of expectedRoutes) {
  const filePath = route === '/'
    ? path.join(distDir, 'index.html')
    : path.join(distDir, route.replace(/^\//, ''), 'index.html')

  if (!fs.existsSync(filePath)) {
    console.error(`❌ File not found: ${filePath} (route: ${route})`)
    errorCount++
    continue
  }

  const html = fs.readFileSync(filePath, 'utf8')

  // Check 1: Title
  const titleMatches = html.match(/<title>(.*?)<\/title>/gi) || []
  if (titleMatches.length !== 1) {
    console.error(`❌ Route ${route}: Expected 1 title, found ${titleMatches.length}`)
    errorCount++
  }

  // Check 2: Meta description
  const descMatches = html.match(/<meta\s+name="description"\s+content="(.*?)"\s*\/?>/gi) || []
  if (descMatches.length !== 1) {
    console.error(`❌ Route ${route}: Expected 1 meta description, found ${descMatches.length}`)
    errorCount++
  }

  // Check 3: Canonical URL
  const canonicalMatches = html.match(/<link\s+rel="canonical"\s+href="(.*?)"\s*\/?>/gi) || []
  if (canonicalMatches.length !== 1) {
    console.error(`❌ Route ${route}: Expected 1 canonical, found ${canonicalMatches.length}`)
    errorCount++
  } else {
    const canonicalHref = canonicalMatches[0].match(/href="(.*?)"/)[1]
    const expectedCanonical = route === '/' ? 'https://reskisetiawan-dev.my.id/' : `https://reskisetiawan-dev.my.id${route}`
    if (canonicalHref !== expectedCanonical) {
      console.error(`❌ Route ${route}: Mismatched canonical! Got ${canonicalHref}, expected ${expectedCanonical}`)
      errorCount++
    }
  }

  // Check 4: Meta robots
  const robotsMatches = html.match(/<meta\s+name="robots"\s+content="(.*?)"\s*\/?>/gi) || []
  if (robotsMatches.length !== 1) {
    console.error(`❌ Route ${route}: Expected 1 meta robots, found ${robotsMatches.length}`)
    errorCount++
  } else {
    const robotsContent = robotsMatches[0].match(/content="(.*?)"/)[1]
    if (!robotsContent.includes('index') || robotsContent.includes('noindex')) {
      console.error(`❌ Route ${route}: Invalid robots content: ${robotsContent}`)
      errorCount++
    }
  }

  // Check 5: H1 count
  const h1Matches = html.match(/<h1[\s>]/gi) || []
  if (h1Matches.length !== 1) {
    console.error(`❌ Route ${route}: Expected exactly 1 <h1>, found ${h1Matches.length}`)
    errorCount++
  }

  // Check 6: JSON-LD count and validity
  const jsonLdMatches = html.match(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi) || []
  if (jsonLdMatches.length !== 1) {
    console.error(`❌ Route ${route}: Expected exactly 1 JSON-LD script, found ${jsonLdMatches.length}`)
    errorCount++
  } else {
    try {
      const jsonRaw = jsonLdMatches[0].replace(/<script[^>]*>/i, '').replace(/<\/script>$/i, '')
      const parsed = JSON.parse(jsonRaw)
      if (!parsed['@context'] || (!parsed['@type'] && !parsed['@graph'])) {
        console.error(`❌ Route ${route}: JSON-LD missing @context, @type, or @graph`)
        errorCount++
      }
      if (route === '/') {
        const personNode = (parsed['@graph'] || []).find((n) => n['@type'] === 'Person')
        if (!personNode || personNode['@id'] !== 'https://reskisetiawan-dev.my.id/#person') {
          console.error(`❌ Route /: Missing canonical Person @id`)
          errorCount++
        } else if (!(personNode.sameAs || []).includes('https://github.com/reskisetiawan301210-ai')) {
          console.error(`❌ Route /: Person sameAs missing verified GitHub profile`)
          errorCount++
        }
      }
      if (route === '/proyek/omnisphere') {
        if (parsed['@type'] !== 'SoftwareApplication' || parsed.operatingSystem !== 'Android') {
          console.error(`❌ Route ${route}: Expected SoftwareApplication with operatingSystem Android`)
          errorCount++
        }
        if (parsed.aggregateRating || parsed.offers) {
          console.error(`❌ Route ${route}: Must not include fabricated rating or offers`)
          errorCount++
        }
      }
    } catch (err) {
      console.error(`❌ Route ${route}: JSON-LD JSON parse error: ${err.message}`)
      errorCount++
    }
  }

  // Check 7: Content length (word count of rendered body)
  const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i)
  const bodyHtml = bodyMatch ? bodyMatch[1] : html
  const cleanBody = bodyHtml
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  const wordCount = cleanBody.split(/\s+/).filter(Boolean).length

  // Check 7b (Phase 5 Guard): No visible references to class 10/11/12, Kelas X, or PPLG in rendered visible body text
  const forbiddenTextPatterns = [
    /\bkelas\s*(10|11|12|x)\b/i,
    /\b10th-grade\b/i,
    /\bgrade\s*10\b/i,
    /\bpplg\b/i,
  ]
  for (const pat of forbiddenTextPatterns) {
    if (pat.test(cleanBody)) {
      console.error(`❌ Route ${route}: Found forbidden visible education text matching ${pat}`)
      errorCount++
    }
  }

  report.push({
    route,
    wordCount,
    title: titleMatches[0]?.replace(/<[^>]+>/g, ''),
    h1: (html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || [])[1]?.replace(/<[^>]+>/g, '').trim(),
  })
}

// Check 8: Redirect alias routes must NOT exist as static HTML files in dist/
for (const forbidden of [
  'tentang/index.html',
  'pengalaman/index.html',
  'pengalaman/aura-global/index.html',
  'pengalaman/lifehub-ai/index.html',
  'pengalaman/nexus-ai-office/index.html',
]) {
  const fp = path.join(distDir, forbidden)
  if (fs.existsSync(fp)) {
    console.error(`❌ Redirect route should not exist as static file: dist/${forbidden}`)
    errorCount++
  } else {
    console.log(`✓ Confirmed absent: dist/${forbidden}`)
  }
}

// Check 9: dist/404.html static integrity
const notFoundFile = path.join(distDir, '404.html')
if (!fs.existsSync(notFoundFile)) {
  console.error('❌ Missing dist/404.html')
  errorCount++
} else {
  const nfHtml = fs.readFileSync(notFoundFile, 'utf8')
  const nfH1Count = (nfHtml.match(/<h1[\s>]/gi) || []).length
  const nfHasNoIndex = /<meta\s+name="robots"\s+content="noindex,\s*nofollow"\s*\/?>/i.test(nfHtml)
  const nfHasCanonical = /<link\s+rel="canonical"/i.test(nfHtml)
  const nfHasJsonLd = /type=["']application\/ld\+json["']/i.test(nfHtml)
  const nfHasOgUrl = /property=["']og:url["']/i.test(nfHtml)
  const nfHasTwitterUrl = /name=["']twitter:url["']/i.test(nfHtml)

  if (!nfHasNoIndex) { console.error('❌ dist/404.html missing noindex, nofollow'); errorCount++ }
  if (nfHasCanonical) { console.error('❌ dist/404.html must NOT have canonical tag'); errorCount++ }
  if (nfHasJsonLd) { console.error('❌ dist/404.html must NOT have JSON-LD'); errorCount++ }
  if (nfHasOgUrl) { console.error('❌ dist/404.html must NOT have og:url'); errorCount++ }
  if (nfHasTwitterUrl) { console.error('❌ dist/404.html must NOT have twitter:url'); errorCount++ }
  if (nfH1Count !== 1) { console.error(`❌ dist/404.html expected 1 <h1>, found ${nfH1Count}`); errorCount++ }
  console.log('✓ Checked dist/404.html static metadata')
}

// Check 10b-pre: Internal link graph check across all static HTML routes (no orphans, no links to redirected/broken URLs)
console.log('\n--- Internal Link Graph Check (Static HTML) ---')
const validRouteSet = new Set(expectedRoutes)
const redirectSourceSet = new Set(expectedRedirects.map((r) => r.source))
const inboundCounts = new Map(expectedRoutes.map((r) => [r, 0]))
for (const route of expectedRoutes) {
  const filePath = route === '/'
    ? path.join(distDir, 'index.html')
    : path.join(distDir, route.replace(/^\//, ''), 'index.html')
  const html = fs.readFileSync(filePath, 'utf8')
  const hrefs = [...html.matchAll(/<a\b[^>]*href=["'](.*?)["']/gi)].map((m) => m[1])
  const uniqueTargets = new Set()
  for (const h of hrefs) {
    let clean = ''
    if (h.startsWith('/') && !h.startsWith('//')) {
      clean = h.split('#')[0].split('?')[0] || '/'
    } else if (h.startsWith('https://reskisetiawan-dev.my.id')) {
      clean = h.replace('https://reskisetiawan-dev.my.id', '').split('#')[0].split('?')[0] || '/'
    }
    if (clean) uniqueTargets.add(clean)
  }
  for (const target of uniqueTargets) {
    if (redirectSourceSet.has(target)) {
      console.error(`❌ Internal link points to redirected URL: ${route} -> ${target}`)
      errorCount++
    } else if (!validRouteSet.has(target)) {
      console.error(`❌ Internal link points to unknown URL: ${route} -> ${target}`)
      errorCount++
    } else if (target !== route) {
      inboundCounts.set(target, (inboundCounts.get(target) || 0) + 1)
    }
  }
}
for (const [r, cnt] of inboundCounts.entries()) {
  if (cnt === 0) {
    console.error(`❌ Orphan page detected (0 incoming internal links in static HTML): ${r}`)
    errorCount++
  }
}
console.log(`✓ Checked internal links across ${expectedRoutes.length} routes (orphan count: ${[...inboundCounts.values()].filter((v) => v === 0).length})`)

// Check 9b (Phase 6 Guard): Zero duplicate images across Focus Areas & Blog Articles + all sitemap images exist
console.log('\n--- Image Uniqueness & Asset Existence Check ---')
const usedEditorialImages = new Map()
for (const area of focusAreasData) {
  const img = area.image
  if (!img || !fs.existsSync(path.join(rootDir, 'public', img.replace(/^\//, '')))) {
    console.error(`❌ Focus area ${area.slug}: missing image file ${img}`)
    errorCount++
  } else if (usedEditorialImages.has(img)) {
    console.error(`❌ Duplicate editorial image: ${img} used by both ${usedEditorialImages.get(img)} and focus:${area.slug}`)
    errorCount++
  } else {
    usedEditorialImages.set(img, `focus:${area.slug}`)
  }
}
for (const art of articlesData) {
  const img = art.coverImage
  if (!img || !fs.existsSync(path.join(rootDir, 'public', img.replace(/^\//, '')))) {
    console.error(`❌ Article ${art.slug}: missing coverImage file ${img}`)
    errorCount++
  } else if (usedEditorialImages.has(img)) {
    console.error(`❌ Duplicate editorial image: ${img} used by both ${usedEditorialImages.get(img)} and article:${art.slug}`)
    errorCount++
  } else {
    usedEditorialImages.set(img, `article:${art.slug}`)
  }
}
const sitemapXml = fs.readFileSync(path.join(rootDir, 'public', 'sitemap.xml'), 'utf8')
const sitemapLocs = [...sitemapXml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) =>
  m[1].trim().replace('https://reskisetiawan-dev.my.id', '') || '/'
)
const sitemapLocSet = new Set(sitemapLocs)
for (const r of expectedRoutes) {
  if (!sitemapLocSet.has(r)) {
    console.error(`❌ Route missing from public/sitemap.xml: ${r}`)
    errorCount++
  }
}
for (const loc of sitemapLocs) {
  if (!validRouteSet.has(loc)) {
    console.error(`❌ Unexpected route in public/sitemap.xml: ${loc}`)
    errorCount++
  }
}
const sitemapImgUrls = [...sitemapXml.matchAll(/<image:loc>(.*?)<\/image:loc>/g)].map((m) => m[1].trim())
for (const imgUrl of sitemapImgUrls) {
  if (imgUrl.startsWith('https://reskisetiawan-dev.my.id/')) {
    const rel = imgUrl.replace('https://reskisetiawan-dev.my.id/', '')
    if (!fs.existsSync(path.join(rootDir, 'public', rel))) {
      console.error(`❌ Sitemap image does not exist on disk: public/${rel}`)
      errorCount++
    }
  }
}
console.log(`✓ Checked ${usedEditorialImages.size} unique Focus+Blog images & ${sitemapImgUrls.length} sitemap <image:loc> assets`)

// Check 9c (Phase 7 Guard): Verify exact declared dimensions for all 5 projects + 8 certificates & aleksa-og.png < 200 KB
console.log('\n--- Image Dimensions & OG Compression Check ---')
const aleksaOgPath = path.join(rootDir, 'public', 'images', 'og', 'aleksa-og.png')
const aleksaOgSize = fs.statSync(aleksaOgPath).size
if (aleksaOgSize >= 200 * 1024) {
  console.error(`❌ public/images/og/aleksa-og.png exceeds 200 KB (${(aleksaOgSize / 1024).toFixed(1)} KB)`)
  errorCount++
} else {
  console.log(`✓ public/images/og/aleksa-og.png compressed to ${(aleksaOgSize / 1024).toFixed(1)} KB (< 200 KB)`)
}
for (const p of projectsData) {
  const full = path.join(rootDir, 'public', p.image.replace(/^\//, ''))
  const meta = await sharp(full).metadata()
  if (p.imageWidth !== meta.width || p.imageHeight !== meta.height) {
    console.error(`❌ Project ${p.slug}: declared ${p.imageWidth}x${p.imageHeight} != actual ${meta.width}x${meta.height}`)
    errorCount++
  }
}
for (const c of certificatesData) {
  const full = path.join(rootDir, 'public', c.image.replace(/^\//, ''))
  const meta = await sharp(full).metadata()
  if (c.width !== meta.width || c.height !== meta.height) {
    console.error(`❌ Certificate ${c.id}: declared ${c.width}x${c.height} != actual ${meta.width}x${meta.height}`)
    errorCount++
  }
}
console.log(`✓ Verified exact pixel dimensions for ${projectsData.length} projects & ${certificatesData.length} certificates`)
for (const shot of omnisphereConfig.screenshots) {
  const full = path.join(rootDir, 'public', shot.src.replace(/^\//, ''))
  if (!fs.existsSync(full)) {
    console.error(`❌ Missing OmniSphere gallery photo: ${shot.src}`)
    errorCount++
  } else {
    const meta = await sharp(full).metadata()
    if (shot.width !== meta.width || shot.height !== meta.height) {
      console.error(`❌ OmniSphere shot ${shot.id}: declared ${shot.width}x${shot.height} != actual ${meta.width}x${meta.height}`)
      errorCount++
    }
  }
}
const videoFull = path.join(rootDir, 'public', omnisphereConfig.demoVideoUrl.replace(/^\//, ''))
if (!fs.existsSync(videoFull) || fs.statSync(videoFull).size < 100_000) {
  console.error(`❌ Missing or invalid OmniSphere demo video: ${omnisphereConfig.demoVideoUrl}`)
  errorCount++
} else {
  console.log(`✓ Verified OmniSphere gallery (${omnisphereConfig.screenshots.length} photos) & demo video (${(fs.statSync(videoFull).size / (1024 * 1024)).toFixed(2)} MB)`)
}

// Check 10: Embedded HTTP server tests emulating vercel.json
console.log('\n--- HTTP Server Validation (Vercel Emulation) ---')
const server = createVercelEmulationServer()
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
const { port } = server.address()
const baseUrl = `http://127.0.0.1:${port}`
const homeTitle = (fs.readFileSync(path.join(distDir, 'index.html'), 'utf8').match(/<title>(.*?)<\/title>/i) || [])[1] || ''

try {
  // 10a. All 33 valid routes -> 200
  for (const route of expectedRoutes) {
    const res = await fetch(`${baseUrl}${route}`, { redirect: 'manual' })
    const html = await res.text()
    const expectedCanonical = route === '/' ? 'https://reskisetiawan-dev.my.id/' : `https://reskisetiawan-dev.my.id${route}`
    const canon = (html.match(/<link\s+rel="canonical"\s+href="(.*?)"\s*\/?>/i) || [])[1]
    const robots = (html.match(/<meta\s+name="robots"\s+content="(.*?)"\s*\/?>/i) || [])[1] || ''
    if (res.status !== 200) {
      console.error(`❌ HTTP ${route}: expected 200, got ${res.status}`)
      errorCount++
    } else if (canon !== expectedCanonical) {
      console.error(`❌ HTTP ${route}: expected canonical ${expectedCanonical}, got ${canon}`)
      errorCount++
    } else if (!robots.includes('index') || robots.includes('noindex')) {
      console.error(`❌ HTTP ${route}: invalid robots "${robots}"`)
      errorCount++
    }
  }
  console.log(`✓ Checked HTTP 200 + canonical + robots for all ${expectedRoutes.length} sitemap routes`)

  // 10b. Redirects -> 301 single-hop to 200
  for (const redir of expectedRedirects) {
    const res = await fetch(`${baseUrl}${redir.source}`, { redirect: 'manual' })
    const loc = res.headers.get('location')
    if (res.status !== redir.status || loc !== redir.destination) {
      console.error(`❌ Redirect ${redir.source}: expected ${redir.status} -> ${redir.destination}, got ${res.status} -> ${loc}`)
      errorCount++
      continue
    }
    const destRes = await fetch(`${baseUrl}${loc}`, { redirect: 'manual' })
    if (destRes.status !== 200) {
      console.error(`❌ Redirect destination ${loc} from ${redir.source}: expected 200 (single hop), got ${destRes.status}`)
      errorCount++
    } else {
      console.log(`✓ Redirect ${redir.source} -> ${res.status} -> ${loc} -> 200 (1 hop)`)
    }
  }

  // 10c. Trailing slash -> 308 -> 200
  const tsRes = await fetch(`${baseUrl}/profil/`, { redirect: 'manual' })
  const tsLoc = tsRes.headers.get('location')
  if (tsRes.status !== 308 || tsLoc !== '/profil') {
    console.error(`❌ Trailing slash /profil/: expected 308 -> /profil, got ${tsRes.status} -> ${tsLoc}`)
    errorCount++
  } else {
    const tsDest = await fetch(`${baseUrl}${tsLoc}`, { redirect: 'manual' })
    if (tsDest.status !== 200) {
      console.error(`❌ Trailing slash dest ${tsLoc}: expected 200, got ${tsDest.status}`)
      errorCount++
    } else {
      console.log(`✓ Trailing slash /profil/ -> 308 -> /profil -> 200`)
    }
  }

  // 10d. Nonexistent paths -> genuine HTTP 404
  for (const nfPath of nonexistentPaths) {
    const res = await fetch(`${baseUrl}${nfPath}`, { redirect: 'manual' })
    const html = await res.text()
    const title = (html.match(/<title>(.*?)<\/title>/i) || [])[1] || ''
    const hasNoIndex = /<meta\s+name="robots"\s+content="noindex,\s*nofollow"\s*\/?>/i.test(html)
    const hasCanon = /<link\s+rel="canonical"/i.test(html)
    if (res.status !== 404) {
      console.error(`❌ Nonexistent ${nfPath}: expected 404, got ${res.status}`)
      errorCount++
    } else if (!hasNoIndex || hasCanon || title === homeTitle) {
      console.error(`❌ Nonexistent ${nfPath}: bad 404 payload (noindex=${hasNoIndex}, hasCanon=${hasCanon}, title="${title}")`)
      errorCount++
    } else {
      console.log(`✓ Nonexistent ${nfPath} -> 404 (noindex, no canonical, not homepage)`)
    }
  }
} finally {
  await new Promise((resolve) => server.close(resolve))
}

console.log('\n--- Summary Table ---')
console.table(report.map(r => ({
  Route: r.route,
  'Word Count': r.wordCount,
  'H1 Heading': r.h1?.slice(0, 45) + (r.h1?.length > 45 ? '...' : '')
})))

if (errorCount === 0) {
  console.log(`\n🎉 ALL CHECKS PASSED! (${expectedRoutes.length} valid routes, ${expectedRedirects.length} redirects, trailing slash, ${nonexistentPaths.length} 404 tests — 0 errors)\n`)
} else {
  console.error(`\n❌ Validation finished with ${errorCount} errors.\n`)
  process.exit(1)
}
