import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const distDir = path.resolve(__dirname, '../dist')

const expectedRoutes = [
  '/',
  '/profil',
  '/tentang',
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
  '/pengalaman/aura-global',
  '/pengalaman/lifehub-ai',
  '/pengalaman/nexus-ai-office',
  '/area-fokus/kecerdasan-buatan-agent',
  '/area-fokus/keamanan-siber-web',
  '/area-fokus/robotika-sistem-tertanam',
  '/kontak',
]

console.log(`Checking ${expectedRoutes.length} expected routes in dist/...\n`)

let errorCount = 0
let report = []

for (const route of expectedRoutes) {
  let filePath = route === '/' 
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
    const expectedCanonical = route === '/tentang' 
      ? 'https://reskisetiawan-dev.my.id/profil'
      : (route === '/' ? 'https://reskisetiawan-dev.my.id/' : `https://reskisetiawan-dev.my.id${route}`)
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

  report.push({
    route,
    wordCount,
    title: titleMatches[0]?.replace(/<[^>]+>/g, ''),
    h1: (html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || [])[1]?.replace(/<[^>]+>/g, '').trim(),
  })
}

console.log('--- Summary Table ---')
console.table(report.map(r => ({
  Route: r.route,
  'Word Count': r.wordCount,
  'H1 Heading': r.h1?.slice(0, 45) + (r.h1?.length > 45 ? '...' : '')
})))

if (errorCount === 0) {
  console.log(`\n🎉 ALL ${expectedRoutes.length} ROUTES PASSED VALIDATION! (0 errors)\n`)
} else {
  console.error(`\n❌ Validation finished with ${errorCount} errors.\n`)
  process.exit(1)
}
