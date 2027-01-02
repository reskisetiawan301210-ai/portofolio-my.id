/**
 * scripts/generate-static-pages.mjs
 * 
 * Static HTML Pre-baker for Reski Setiawan Portfolio
 * Menghasilkan file static HTML lengkap untuk semua 28 rute publik pada folder dist/
 * Dilengkapi semantic markup, metadata unik, OpenGraph, canonical, dan JSON-LD terstruktur
 * agar crawler mesin pencari (Googlebot, Google-Extended, Bingbot) dapat langsung
 * mengindeks konten tanpa menunggu rendering JavaScript.
 */

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

import siteConfig, { SITE_URL, getVerifiedSameAs } from '../src/config/site.js'
import omnisphereConfig from '../src/config/omnisphereConfig.js'
import {
  projectsData,
  servicesData,
  focusAreasData,
  techStackData,
} from '../src/data/portfolioData.js'
import { articlesData } from '../src/data/articlesData.js'
import { certificatesData } from '../src/data/certificatesData.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const DIST_DIR = path.resolve(__dirname, '../dist')

function escapeHtml(str) {
  if (!str) return ''
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}

function buildHtmlPage(template, pageMeta) {
  const {
    title,
    description,
    path: routePath,
    image,
    type = 'website',
    schema,
    contentHtml,
  } = pageMeta

  const canonicalUrl = pageMeta.canonical || `${SITE_URL}${routePath === '/' ? '/' : routePath}`
  const imageUrl = image ? (image.startsWith('http') ? image : `${SITE_URL}${image}`) : `${SITE_URL}/images/og-image.png`

  let html = template

  // 1. Replace Title
  html = html.replace(/<title>.*?<\/title>/i, `<title>${escapeHtml(title)}</title>`)
  html = html.replace(/<meta name="title" content=".*?" \/>/i, `<meta name="title" content="${escapeHtml(title)}" />`)

  // 2. Replace Description
  html = html.replace(/<meta name="description" content=".*?" \/>/i, `<meta name="description" content="${escapeHtml(description)}" />`)

  // 3. Replace Canonical
  html = html.replace(/<link rel="canonical" href=".*?" \/>/i, `<link rel="canonical" href="${canonicalUrl}" />`)

  // 4. Replace OpenGraph
  html = html.replace(/<meta property="og:type" content=".*?" \/>/i, `<meta property="og:type" content="${type}" />`)
  html = html.replace(/<meta property="og:title" content=".*?" \/>/i, `<meta property="og:title" content="${escapeHtml(title)}" />`)
  html = html.replace(/<meta property="og:description" content=".*?" \/>/i, `<meta property="og:description" content="${escapeHtml(description)}" />`)
  html = html.replace(/<meta property="og:url" content=".*?" \/>/i, `<meta property="og:url" content="${canonicalUrl}" />`)
  html = html.replace(/<meta property="og:image" content=".*?" \/>/i, `<meta property="og:image" content="${imageUrl}" />`)
  html = html.replace(/<meta property="og:image:alt" content=".*?" \/>/i, `<meta property="og:image:alt" content="${escapeHtml(title)}" />`)

  // 5. Replace Twitter
  html = html.replace(/<meta name="twitter:url" content=".*?" \/>/i, `<meta name="twitter:url" content="${canonicalUrl}" />`)
  html = html.replace(/<meta name="twitter:title" content=".*?" \/>/i, `<meta name="twitter:title" content="${escapeHtml(title)}" />`)
  html = html.replace(/<meta name="twitter:description" content=".*?" \/>/i, `<meta name="twitter:description" content="${escapeHtml(description)}" />`)
  html = html.replace(/<meta name="twitter:image" content=".*?" \/>/i, `<meta name="twitter:image" content="${imageUrl}" />`)

  // 6. Manage Structured Data JSON-LD
  // Halaman turunan tidak boleh mewarisi skema homepage yang tidak relevan dari baseTemplate
  if (routePath !== '/') {
    html = html.replace(/(?:<!--[^\n]*?-->\s*)?<script\b[^>]*?type=['"]application\/ld\+json['"][^>]*>[\s\S]*?<\/script>\s*/i, '')
    if (schema) {
      const schemaScript = `\n    <!-- Page Specific Structured Data JSON-LD -->\n    <script id="schema-jsonld" type="application/ld+json">\n${JSON.stringify(schema, null, 2)}\n    </script>\n  </head>`
      html = html.replace('</head>', schemaScript)
    }
  } else {
    // Homepage: pertahankan skema bawaan baseTemplate, atau ganti jika ada skema eksplisit
    if (schema) {
      html = html.replace(/(?:<!--[^\n]*?-->\s*)?<script\b[^>]*?type=['"]application\/ld\+json['"][^>]*>[\s\S]*?<\/script>\s*/i, '')
      const schemaScript = `\n    <!-- Homepage Structured Data JSON-LD -->\n    <script id="schema-jsonld" type="application/ld+json">\n${JSON.stringify(schema, null, 2)}\n    </script>\n  </head>`
      html = html.replace('</head>', schemaScript)
    }
  }

  // 7. Inject Semantic Static Content into #root (Hydration compatible)
  if (contentHtml) {
    const isErrorPage = routePath === '/404'
    const staticNavHtml = isErrorPage
      ? ''
      : `<header class="static-nav-shell"><nav aria-label="Navigasi Utama"><a href="/">Beranda</a> · <a href="/proyek">Karya</a> · <a href="/layanan">Layanan</a> · <a href="/sertifikat">Sertifikat</a> · <a href="/blog">Blog</a> · <a href="/profil">Profil</a> · <a href="/perjalanan">Perjalanan</a> · <a href="/pendidikan">Pendidikan</a> · <a href="/kontak">Kontak</a></nav></header>`
    const staticFooterHtml = isErrorPage
      ? ''
      : `<footer class="static-footer-shell"><p>© ${new Date().getFullYear()} ${escapeHtml(siteConfig.name)} — ${escapeHtml(siteConfig.role)} (${escapeHtml(siteConfig.location)}).</p><nav aria-label="Navigasi Footer"><a href="/proyek">Karya</a> · <a href="/layanan">Layanan</a> · <a href="/sertifikat">Sertifikat</a> · <a href="/blog">Blog</a> · <a href="/profil">Profil</a> · <a href="/perjalanan">Perjalanan</a> · <a href="/pendidikan">Pendidikan</a> · <a href="/kontak">Kontak</a></nav></footer>`
    html = html.replace('<div id="root"></div>', `<div id="root">${staticNavHtml}${contentHtml}${staticFooterHtml}</div>`)
  }

  return html
}

function generatePages() {
  console.log('🚀 Memulai static HTML generation untuk semua rute publik...')

  const indexPath = path.join(DIST_DIR, 'index.html')
  if (!fs.existsSync(indexPath)) {
    console.error('❌ dist/index.html belum ada. Jalankan vite build terlebih dahulu.')
    process.exit(1)
  }

  const baseTemplate = fs.readFileSync(indexPath, 'utf-8')
  let count = 0

  // 0. BERANDA RESMI (/)
  const homeContent = `
    <main class="home-semantic-stage">
      <section class="hero-semantic-block">
        <div class="hero-headline-row">
          <span class="hero-word-outline">RESKI</span>
          <span class="hero-word-solid">SETIAWAN</span>
        </div>
        <div class="hero-ui-row">
          <div class="hero-col-left">
            <h1 class="hero-role-heading">
              <span class="sr-only">Reski Setiawan – </span>
              <span>Software Developer &amp;</span>
              <span>Web Developer</span>
            </h1>
            <p class="hero-bio-lead">Saya Reski Setiawan, Software Developer dan Web Developer dari Majalengka, Jawa Barat. Saya mengembangkan aplikasi Android OmniSphere (Flutter &amp; Rust Audio DSP), situs layanan web AURA GLOBAL, LifeHub AI, dan robot suara ESP32-S3 ALEKSA. Siswa SMKN 1 Talaga — Rekayasa Perangkat Lunak.</p>
          </div>
        </div>
      </section>

      <section class="home-semantic-projects" style="margin-bottom: 3.5rem;">
          <h2>Karya &amp; Rekayasa Perangkat Lunak Pilihan</h2>
          <div class="projects-list">
            ${projectsData.map(p => `
              <article class="project-item" style="margin-bottom: 2.5rem;">
                ${p.image ? `
                <figure class="project-media-figure" style="margin: 0 0 1rem 0;">
                  <picture>
                    <source srcset="${SITE_URL}${p.image}" type="image/webp">
                    <img src="${SITE_URL}${p.imageJpg || p.image}" alt="${escapeHtml(p.imageAlt || `${p.title} – Karya Software Developer Reski Setiawan`)}" title="${escapeHtml(p.title)} – Reski Setiawan" width="${p.imageWidth}" height="${p.imageHeight}" loading="lazy" style="max-width: 100%; height: auto; border-radius: 8px; display: block;" />
                  </picture>
                  <figcaption style="font-size: 0.85rem; color: #64748b; margin-top: 0.5rem;">${escapeHtml(p.title)}: ${escapeHtml(p.oneLiner)} oleh Reski Setiawan</figcaption>
                </figure>
                ` : ''}
                <h3><a href="/proyek/${p.slug}">${escapeHtml(p.title)}</a></h3>
                <p>${escapeHtml(p.summary)}</p>
                <p>Teknologi: ${escapeHtml(p.tech)}</p>
              </article>
            `).join('')}
          </div>
        </section>

        <section class="home-semantic-services" style="margin-bottom: 3.5rem;">
          <h2><a href="/layanan">Layanan Pembuatan Website &amp; Rekayasa Web</a></h2>
          <p>Solusi pengembangan antarmuka web modern, responsif, dan terstruktur semantik untuk bisnis lokal dan portofolio:</p>
          <ul>
            ${servicesData.map(s => `<li><a href="/layanan/${s.slug}">${escapeHtml(s.title)}</a> — ${escapeHtml(s.shortDesc)}</li>`).join('')}
          </ul>
        </section>

        <section class="home-semantic-focus" style="margin-bottom: 3.5rem;">
          <h2>Area Fokus Teknis &amp; Eksplorasi</h2>
          <ul>
            ${focusAreasData.map(f => `<li><a href="/area-fokus/${f.slug}">${escapeHtml(f.title)}</a> — ${escapeHtml(f.oneLiner)}</li>`).join('')}
          </ul>
        </section>

        <section class="home-semantic-certs" style="margin-bottom: 3.5rem;">
          <h2><a href="/sertifikat">Sertifikasi &amp; Kredensial Resmi Terverifikasi</a></h2>
          <p>Kredensial dan sertifikat kompetensi resmi yang diraih oleh Reski Setiawan:</p>
          <div class="certs-list">
            ${certificatesData.map(c => `
              <article class="cert-item" style="margin-bottom: 2.5rem;">
                <h3>${escapeHtml(c.title)} – ${escapeHtml(c.issuer)}</h3>
                <figure class="cert-card-media" style="margin: 0 0 1rem 0;">
                  <picture>
                    <source srcset="${SITE_URL}${c.image}" type="image/webp">
                    <img src="${SITE_URL}${c.imageJpg || c.image}" alt="${escapeHtml(c.alt)}" title="${escapeHtml(c.title)} – ${escapeHtml(c.issuer)} – Reski Setiawan" width="${c.width}" height="${c.height}" loading="eager" decoding="async" style="width: 100%; height: auto; border-radius: 8px; display: block;" />
                  </picture>
                  <figcaption style="font-size: 0.85rem; color: #64748b; margin-top: 0.5rem;">Sertifikat ${escapeHtml(c.title)} diterbitkan oleh ${escapeHtml(c.issuer)} untuk Reski Setiawan</figcaption>
                </figure>
                <p>${escapeHtml(c.description)}</p>
              </article>
            `).join('')}
          </div>
        </section>

        <section class="home-semantic-education" style="margin-bottom: 3.5rem;">
          <h2><a href="/pendidikan">Latar Belakang Pendidikan</a></h2>
          <article>
            <h3>SMKN 1 Talaga — Rekayasa Perangkat Lunak</h3>
            <p>Siswa SMKN 1 Talaga — Rekayasa Perangkat Lunak (konteks pendidikan pendukung di samping pengembangan proyek perangkat lunak nyata).</p>
          </article>
        </section>
      </div>
    </main>
  `

  writeRoute('/', {
    title: 'Reski Setiawan – Software Developer & Web Developer',
    description: 'Portofolio resmi Reski Setiawan, Software Developer & Web Developer dari Majalengka. Membangun aplikasi Android OmniSphere, web modern, LifeHub AI, dan robot AI ALEKSA.',
    path: '/',
    contentHtml: homeContent,
  })

  // 1. PROFIL ENTITAS RESKI SETIAWAN (/profil)
  const profileSchema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'Profil Reski Setiawan – Software Developer & Web Developer',
    description: 'Profil Reski Setiawan, Software Developer dan Web Developer asal Majalengka, Jawa Barat. Siswa SMKN 1 Talaga — Rekayasa Perangkat Lunak.',
    url: `${SITE_URL}/profil`,
    mainEntity: {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: siteConfig.name,
      jobTitle: siteConfig.role,
      url: SITE_URL,
      image: `${SITE_URL}/images/og-image.png`,
      sameAs: getVerifiedSameAs(),
      affiliation: {
        '@type': 'EducationalOrganization',
        name: 'SMKN 1 Talaga',
        department: 'Rekayasa Perangkat Lunak',
      },
    },
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Beranda', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Profil', item: `${SITE_URL}/profil` },
      ],
    },
  }

  const aboutContent = `
    <main class="detail-page-wrap">
      <div class="container">
        <header class="detail-header-block">
          <h1 class="detail-title">Profil Reski Setiawan</h1>
          <p class="detail-lead">Saya <strong>Reski Setiawan</strong>, Software Developer dan Web Developer dari Majalengka, Jawa Barat (Siswa SMKN 1 Talaga — Rekayasa Perangkat Lunak). Pekerjaan saya berfokus pada aplikasi web, aplikasi Android dengan Flutter dan Rust DSP, perangkat keras ESP32-S3, serta dasar keamanan siber.</p>
        </header>
        <figure class="author-profile-figure" style="margin: 0 0 2rem 0;">
          <img src="${SITE_URL}/images/og-image.png" alt="Reski Setiawan – Software Developer &amp; Web Developer" title="Reski Setiawan" width="1200" height="630" loading="eager" style="width: 100%; height: auto; border-radius: 12px; display: block;" />
          <figcaption style="font-size: 0.85rem; color: #64748b; margin-top: 0.5rem;">Reski Setiawan – Software Developer &amp; Web Developer asal Majalengka, Jawa Barat</figcaption>
        </figure>
        <div class="detail-content-grid">
          <article class="detail-main-col">
            <section class="detail-card" style="margin-bottom: 2rem;">
              <h2>01. Siapa Saya &amp; Mengapa Saya Tertarik pada Teknologi</h2>
              <p>Saya adalah pelajar dan pengembang perangkat lunak dari Jawa Barat, Indonesia. Ketertarikan saya berawal dari melihat bagaimana barisan kode logis dapat diwujudkan menjadi antarmuka interaktif dan perangkat fisik yang bisa langsung digunakan.</p>
              <p>Saya tertarik pada perangkat lunak yang benar-benar memecahkan masalah harian. Fokus saya ada pada kecepatan muat halaman, navigasi yang jelas, dan kode yang tetap mudah dirawat saat fitur bertambah.</p>
              <p><strong>Filosofi Saya:</strong> Produk digital terbaik adalah produk yang benar-benar dipakai dan memberi kemudahan bagi penggunanya. Setiap proyek yang saya kerjakan selalu berawal dari pertanyaan: <em>&quot;Masalah apa yang sedang ingin diselesaikan?&quot;</em></p>
            </section>

            <section class="detail-card" style="margin-bottom: 2rem;">
              <h2>02. Aktivitas &amp; Proyek yang Sedang Saya Jalankan</h2>
              <p>Saat ini waktu saya di luar jam sekolah dihabiskan untuk mengembangkan dan memelihara empat inisiatif utama:</p>
              <div style="margin-top: 1rem;">
                <h3>1. <a href="/proyek/omnisphere">OmniSphere ↗</a></h3>
                <p>Aplikasi pemutar musik Android buatan sendiri dengan antarmuka Flutter, pipeline audio Media3/Kotlin, dan mesin pemrosesan audio Rust DSP (JNI).</p>
              </div>
              <div style="margin-top: 1rem;">
                <h3>2. <a href="/proyek/lifehub-ai">LifeHub AI Workspace ↗</a></h3>
                <p>Sebagai solo developer, saya merancang dan mengoperasikan platform personal workspace produktivitas yang menyatukan pencatatan tugas, catatan kilat, dan keuangan harian. Dilengkapi alur Supabase Cloud, Guest Mode tanpa login wajib, dan kapabilitas Progressive Web App (PWA).</p>
              </div>
              <div style="margin-top: 1rem;">
                <h3>3. <a href="/proyek/aleksa-robot-ai">ALEKSA, Robot Asisten Suara AI ↗</a></h3>
                <p>Robot asisten suara AI berbasis ESP32-S3-N16R8 dengan dukungan board layar ILI9341 kustom, perbaikan I2S MAX98357A, dan pemutar radio MP3 berbasis PSRAM di atas basis XiaoZhi v2.6.0.</p>
              </div>
              <div style="margin-top: 1rem;">
                <h3>4. <a href="/proyek/nexus-ai-office">NEXUS AI OFFICE (NEXUS Kantor AI) ↗</a></h3>
                <p>Sebuah proyek eksplorasi arsitektur konseptual yang meneliti bagaimana beberapa agen kecerdasan buatan dapat berbagi konteks kerja di dalam satu shared workspace virtual.</p>
              </div>
            </section>

            <section class="detail-card" style="margin-bottom: 2rem;">
              <h2>03. Cara Saya Belajar &amp; Membagi Waktu</h2>
              <p>Sebagai <strong>Siswa SMKN 1 Talaga — Rekayasa Perangkat Lunak</strong>, saya memadukan dasar algoritma, logika pemrograman, dan pemodelan basis data dari sekolah dengan pengerjaan proyek perangkat lunak secara mandiri.</p>
              <p>Di luar jam sekolah, saya mengatur jadwal belajar mandiri secara teratur:</p>
              <ul>
                <li><strong>Membaca Dokumentasi Resmi:</strong> Membiasakan diri merujuk dokumentasi MDN Web Docs, React, Flutter, ESP-IDF, dan Supabase agar memahami perilaku sistem hingga ke akar masalahnya.</li>
                <li><strong>Menguji Pemahaman Lewat Sertifikasi:</strong> Mengikuti pelatihan dan ujian terverifikasi di freeCodeCamp (Responsive Web Design), Dicoding (Belajar Dasar AI), Cisco (Introduction to Cybersecurity), Fortinet (NSE 3 &amp; FortiGate 7.6), Google, SoloLearn, dan IBM SkillsBuild.</li>
                <li><strong>Langsung Dipraktikkan di Proyek:</strong> Konsep baru yang saya pelajari langsung diterapkan pada fitur nyata di OmniSphere, LifeHub AI, atau firmware ESP32-S3 ALEKSA.</li>
              </ul>
            </section>

            <section class="detail-card" style="margin-bottom: 2rem;">
              <h2>04. Arah Pengembangan Diri &amp; Komitmen</h2>
              <p>Saya memandang perjalanan di dunia rekayasa perangkat lunak sebagai maraton jangka panjang. Oleh karena itu, arah pengembangan diri saya ke depan difokuskan pada:</p>
              <ul>
                <li><strong>Memperdalam Rekayasa Perangkat Lunak:</strong> Mempelajari pola desain arsitektur (software architecture patterns), pengujian otomatis, dan optimasi performa skala besar.</li>
                <li><strong>Eksplorasi AI &amp; Keamanan Siber:</strong> Terus mempelajari bagaimana model kecerdasan buatan dapat diintegrasikan secara aman dan efisien dengan standar keamanan zero-trust.</li>
                <li><strong>Konsistensi &amp; Integritas:</strong> Menjaga kejujuran dalam setiap karya, tidak pernah mengklaim hal yang belum dikerjakan, dan selalu mengutamakan hasil kerja yang dapat diuji.</li>
              </ul>
              <p>Bagi saya, menjadi seorang developer bukan tentang gelar atau klaim kepakaran, melainkan tentang kemampuan memecahkan masalah dengan rendah hati, teliti, dan konsisten menghadirkan solusi yang bermanfaat bagi sesama.</p>
            </section>
          </article>

          <aside class="detail-sidebar-col">
            <div class="detail-side-card" style="margin-bottom: 1.5rem;">
              <h3>Identitas Resmi</h3>
              <p><strong>Reski Setiawan</strong> – Siswa SMKN 1 Talaga — Rekayasa Perangkat Lunak</p>
              <p>Software Developer &amp; Web Developer · Majalengka, Jawa Barat, Indonesia.</p>
            </div>
            <div class="detail-side-card" style="margin-bottom: 1.5rem;">
              <h3>Tech Stack Utama</h3>
              <p>${techStackData.slice(0, 10).map((t) => escapeHtml(t.name)).join(', ')}</p>
            </div>
            <div class="detail-side-card" style="margin-bottom: 1.5rem;">
              <h3>Halaman Terkait</h3>
              <p><a href="/pendidikan">Baca ringkasan pendidikan SMKN 1 Talaga — Rekayasa Perangkat Lunak ↗</a></p>
              <p><a href="/perjalanan">Simak kronologi perjalanan belajar coding ↗</a></p>
              <p><a href="/blog/faq-reski-setiawan-pendidikan-proyek-keahlian">Buka FAQ Reski Setiawan ↗</a></p>
              <p><a href="/blog/siapa-reski-setiawan-profil-software-engineer-web-developer">Filosofi Rekayasa Perangkat Lunak ↗</a></p>
            </div>
          </aside>
        </div>

        <section class="detail-cta-block" style="margin-top: 3rem; text-align: center;">
          <h2>Tertarik Berdiskusi atau Bekerja Sama?</h2>
          <p>Silakan hubungi saya untuk membahas pembuatan website usaha, kolaborasi proyek, atau sekadar berbagi wawasan seputar dunia pemrograman.</p>
          <p><a href="/kontak">Hubungi Reski Setiawan ↗</a> · <a href="/proyek">Lihat Karya Pilihan ↗</a></p>
        </section>
      </div>
    </main>
  `

  writeRoute('/profil', {
    title: 'Profil Reski Setiawan – Software Developer & Web Developer',
    description: 'Profil Reski Setiawan, Software Developer dan Web Developer asal Majalengka, Jawa Barat. Siswa SMKN 1 Talaga — Rekayasa Perangkat Lunak.',
    path: '/profil',
    schema: profileSchema,
    contentHtml: aboutContent,
  })

  // 2. PENDIDIKAN (/pendidikan)
  const eduSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Pendidikan & Studi Rekayasa Perangkat Lunak – Reski Setiawan',
    description: 'Ringkasan latar belakang pendidikan Reski Setiawan (Siswa SMKN 1 Talaga — Rekayasa Perangkat Lunak) serta penerapannya dalam proyek pengembangan perangkat lunak.',
    author: {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: siteConfig.name,
      jobTitle: siteConfig.role,
      url: SITE_URL,
    },
    publisher: {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: siteConfig.name,
    },
    url: `${SITE_URL}/pendidikan`,
    mainEntityOfPage: `${SITE_URL}/pendidikan`,
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Beranda', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Pendidikan', item: `${SITE_URL}/pendidikan` },
      ],
    },
  }

  const eduContent = `
    <main class="detail-page-wrap">
      <div class="container">
        <header class="detail-header-block">
          <h1 class="detail-title">Pendidikan Saya dan Perjalanan Mempelajari Software Development</h1>
          <p class="detail-lead">Bagaimana saya memadukan kurikulum kejuruan formal di <strong>SMKN 1 Talaga</strong> dengan eksplorasi mandiri di luar jam sekolah untuk membangun perangkat lunak yang fungsional, teruji, dan bernilai nyata.</p>
        </header>

        <div class="detail-content-grid">
          <article class="detail-main-col">
            <section class="detail-card" style="margin-bottom: 2rem;">
              <h2>01. Latar Belakang Pendidikan Saya</h2>
              <p>Sebagai konteks pendukung di samping pengerjaan proyek perangkat lunak mandiri, saya menempuh pendidikan kejuruan sebagai <strong>Siswa SMKN 1 Talaga — Rekayasa Perangkat Lunak</strong> di Kabupaten Majalengka, Jawa Barat.</p>
              <p>Keputusan saya untuk menempuh jalur vokasi berakar dari ketertarikan sejak dini terhadap dunia komputasi. Saya menyadari bahwa saya belajar paling efektif ketika teori langsung diterapkan ke dalam praktik. Di SMK, saya mendapatkan lingkungan yang mendorong pemecahan masalah teknis, logika algoritma terstruktur, serta kebiasaan menulis kode dengan disiplin.</p>
              <p><strong>Fokus Utama Vokasi:</strong> Pembelajaran tidak hanya ditujukan untuk menghafal sintaks, melainkan melatih cara berpikir komputasional (<em>computational thinking</em>)—bagaimana membedah masalah besar menjadi modul-modul kecil yang dapat diselesaikan oleh mesin.</p>
            </section>

            <section class="detail-card" style="margin-bottom: 2rem;">
              <h2>02. Apa yang Ingin Saya Pelajari</h2>
              <p>Ketertarikan saya pada dunia teknologi mencakup beberapa bidang yang saling melengkapi. Namun, saya selalu membedakan dengan jelas antara <strong>kemampuan yang sudah saya praktikkan secara nyata</strong> dan <strong>area yang saat ini masih dalam tahap saya pelajari</strong>:</p>

              <div style="margin-top: 1rem;">
                <h3>A. Kemampuan yang Sudah Saya Praktikkan dalam Proyek</h3>
                <ul>
                  <li><strong>Pengembangan Web Modern:</strong> Membangun antarmuka interaktif dan terstruktur dengan HTML5 semantik, CSS3, Tailwind CSS, JavaScript ES6+, React, dan bundler Vite.</li>
                  <li><strong>Backend &amp; Basis Data:</strong> Mengelola alur autentikasi dan basis data relasional melalui Supabase, serta memahami struktur MVC pada PHP dan Laravel.</li>
                  <li><strong>Progressive Web Apps (PWA):</strong> Mengonfigurasi web manifest dan service worker agar aplikasi web dapat diinstal di perangkat pengguna dan tetap dapat diakses saat offline.</li>
                  <li><strong>SEO Teknis &amp; Web Semantik:</strong> Menerapkan Schema.org JSON-LD, Open Graph, Core Web Vitals, dan struktur hierarki heading untuk keterbacaan optimal oleh mesin pencari.</li>
                </ul>
              </div>

              <div style="margin-top: 1rem;">
                <h3>B. Bidang yang Masih Aktif Saya Pelajari &amp; Eksplorasi</h3>
                <ul>
                  <li><strong>Kecerdasan Buatan &amp; AI Agent:</strong> Mempelajari arsitektur sistem multi-agent, integrasi Large Language Models (LLM) melalui API, serta desain ruang kerja bersama (<em>shared workspace</em>).</li>
                  <li><strong>Robotika &amp; Embedded Systems:</strong> Mengeksplorasi bahasa C++ dan Python untuk mengontrol perangkat mikrokontroler serta membaca sensor fisik.</li>
                  <li><strong>Keamanan Siber (Cybersecurity):</strong> Memahami konsep dasar proteksi web (OWASP Top 10), praktik autentikasi yang aman, serta enkripsi data sisi klien.</li>
                </ul>
              </div>
            </section>

            <section class="detail-card" style="margin-bottom: 2rem;">
              <h2>03. Belajar di Sekolah dan Secara Mandiri</h2>
              <p>Bagi saya, pembelajaran formal di sekolah dan eksplorasi mandiri bukanlah dua hal yang terpisah, melainkan dua sayap yang saling menopang:</p>
              <p><strong>Di sekolah</strong>, bimbingan guru dan kurikulum RPL memberikan fondasi yang kokoh: pemahaman flowchart, notasi pseudocode, perulangan, percabangan logika, relasi tabel database, dan etika kerja seorang pengembang. Sekolah mengajarkan saya disiplin dan ketelitian dalam mematuhi standar.</p>
              <p><strong>Secara mandiri</strong>, saya memanfaatkan dokumentasi resmi, kursus daring berstandar industri (seperti Dicoding, freeCodeCamp, SoloLearn, Cisco, dan Fortinet), serta eksperimen kode langsung di komputer. Belajar mandiri memberi saya keleluasaan untuk mencoba framework terkini, memahami ekosistem open-source, dan merasakan langsung bagaimana rasanya memecahkan error tanpa jalan pintas.</p>
              <p><strong>Prinsip Belajar Saya:</strong> Mengetahui cara kerja sintaks itu penting, tetapi memahami mengapa sebuah solusi dipilih di atas solusi lainnya adalah inti sebenarnya dari rekayasa perangkat lunak.</p>
              <p style="margin-top: 1rem; font-size: 0.9rem; color: #64748b;">
                Catatan mendalam mengenai rutinitas belajar dan dinamika praktikum di kelas dapat dibaca pada artikel <a href="/blog/profil-reski-setiawan-siswa-smkn-1-talaga-pplg-solo-developer">Catatan Siswa RPL SMKN 1 Talaga</a> dan telaah kurikulum di <a href="/blog/pendidikan-pplg-smkn-1-talaga-belajar-coding">Belajar Rekayasa Perangkat Lunak: Membangun Fondasi Software Development</a>.
              </p>
            </section>

            <section class="detail-card" style="margin-bottom: 2rem;">
              <h2>04. Menghubungkan Pembelajaran dengan Proyek</h2>
              <p>Saya selalu berusaha memastikan bahwa apa yang saya pelajari tidak berhenti di catatan teori. Saya menuangkannya ke dalam proyek-proyek nyata:</p>
              <div style="margin-top: 1rem;">
                <h3><a href="/proyek/lifehub-ai">LifeHub AI Workspace ↗</a></h3>
                <p>Ketika belajar tentang manajemen state di React, autentikasi Supabase, dan kapabilitas offline PWA, saya membangun LifeHub AI sebagai platform produktivitas yang menyatukan pencatatan tugas, keuangan, dan catatan harian. Proyek ini live dan dapat diakses di <a href="https://lifehub-ai.my.id">lifehub-ai.my.id</a>.</p>
              </div>
              <div style="margin-top: 1rem;">
                <h3><a href="/proyek/nexus-ai-office">NEXUS AI OFFICE (NEXUS Kantor AI) ↗</a></h3>
                <p>Saat mempelajari orkestrasi alur kerja AI, saya menyusun konsep ruang kerja bersama di mana beberapa agen AI otonom dapat berkolaborasi. Proyek ini merupakan <em>eksplorasi arsitektur konseptual</em> yang saya gunakan sebagai wadah riset desain sistem masa depan.</p>
              </div>
              <div style="margin-top: 1rem;">
                <h3><a href="/proyek/omnisphere">OmniSphere – Pemutar Musik Android ↗</a></h3>
                <p>Aplikasi pemutar musik Android berbasis Flutter dengan lirik sinkron, antarmuka Liquid Glass, dan studio poster musik.</p>
              </div>
              <div style="margin-top: 1rem;">
                <h3><a href="/proyek/aleksa-robot-ai">ALEKSA, Robot Asisten Suara AI ↗</a></h3>
                <p>Robot asisten suara AI berbasis ESP32-S3 yang berjalan di platform Xiaozhi.</p>
              </div>
            </section>

            <section class="detail-card" style="margin-bottom: 2rem;">
              <h2>05. Perkembangan dan Tujuan Saya</h2>
              <p>Saya menyadari sepenuhnya bahwa saya masih berada di tahap awal dari perjalanan panjang di industri perangkat lunak. Saya tidak memposisikan diri sebagai pakar atau ahli serbatahu; saya adalah seorang pelajar yang tekun, konsisten, dan memiliki rasa ingin tahu yang tinggi.</p>
              <p>Tujuan saya ke depan adalah terus memperdalam fondasi arsitektur perangkat lunak, memperbanyak jam terbang dalam menangani studi kasus nyata, memperluas wawasan di bidang komputasi cerdas, dan suatu hari nanti berkontribusi secara signifikan pada produk teknologi berskala besar yang bermanfaat bagi banyak orang.</p>
              <p><strong>Kesimpulan:</strong> Pendidikan kejuruan di SMKN 1 Talaga memberikan saya akar dan fondasi yang kokoh, sementara eksplorasi mandiri dan pengerjaan proyek memberikan saya sayap untuk terus terbang maju. Keduanya saling melengkapi dalam membentuk diri saya menjadi calon software engineer yang bertanggung jawab, adaptif, dan berorientasi pada pemecahan masalah nyata.</p>
            </section>
          </article>

          <aside class="detail-sidebar-col">
            <div class="detail-side-card" style="margin-bottom: 1.5rem;">
              <h3>Identitas Pendidikan</h3>
              <p><strong>SMKN 1 Talaga — Rekayasa Perangkat Lunak</strong></p>
              <p>Status: <strong>Siswa SMKN 1 Talaga — Rekayasa Perangkat Lunak</strong>.</p>
              <p>Lokasi: Talaga, Majalengka, Jawa Barat.</p>
            </div>
            <div class="detail-side-card" style="margin-bottom: 1.5rem;">
              <h3>Sertifikasi Pendukung</h3>
              <p>Memperkuat pembelajaran mandiri dengan 8 sertifikasi industri di bidang web, keamanan jaringan, dan pemrograman.</p>
              <p><a href="/sertifikat">Lihat 8 Sertifikat Terverifikasi ↗</a></p>
            </div>
            <div class="detail-side-card" style="margin-bottom: 1.5rem;">
              <h3>Proyek Implementasi</h3>
              <p><a href="/proyek/omnisphere">✦ OmniSphere (Aplikasi Musik Android) ↗</a></p>
              <p><a href="/proyek/lifehub-ai">✦ LifeHub AI (Personal Workspace) ↗</a></p>
              <p><a href="/proyek/nexus-ai-office">✦ NEXUS AI OFFICE (Multi-Agent Concept) ↗</a></p>
              <p><a href="/proyek/aleksa-robot-ai">✦ ALEKSA, Robot Asisten Suara AI ↗</a></p>
            </div>
          </aside>
        </div>

        <section class="detail-cta-block" style="margin-top: 3rem; text-align: center;">
          <h2>Ingin Melihat Karya Nyata Saya?</h2>
          <p>Jelajahi portofolio lengkap produk digital yang telah saya bangun secara mandiri dan layanan website untuk UMKM.</p>
          <p><a href="/proyek">Buka Katalog Karya ↗</a> · <a href="/blog">Baca Artikel Teknis ↗</a></p>
        </section>
      </div>
    </main>
  `

  writeRoute('/pendidikan', {
    title: 'Pendidikan & Studi Rekayasa Perangkat Lunak – Reski Setiawan',
    description: 'Ringkasan latar belakang pendidikan Reski Setiawan (Siswa SMKN 1 Talaga — Rekayasa Perangkat Lunak) serta penerapannya dalam proyek pengembangan perangkat lunak.',
    path: '/pendidikan',
    schema: eduSchema,
    contentHtml: eduContent,
  })

  // 3. PERJALANAN BELAJAR (/perjalanan)
  const journeySchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Perjalanan Rekayasa & Belajar Coding – Reski Setiawan',
    description: 'Catatan perjalanan Reski Setiawan dari eksperimen mikrokontroler Arduino & ESP hingga membangun OmniSphere, LifeHub AI, AURA GLOBAL Web Studio, dan robot AI ALEKSA.',
    author: { '@type': 'Person', '@id': `${SITE_URL}/#person`, name: siteConfig.name },
    url: `${SITE_URL}/perjalanan`,
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Beranda', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Perjalanan Belajar', item: `${SITE_URL}/perjalanan` },
      ],
    },
  }

  writeRoute('/perjalanan', {
    title: 'Perjalanan Rekayasa & Belajar Coding – Reski Setiawan',
    description: 'Narasi jujur perjalanan belajar Reski Setiawan: langkah awal belajar coding melalui Arduino & ESP, menempuh studi di SMKN 1 Talaga, hingga membangun LifeHub AI, OmniSphere, dan ALEKSA.',
    path: '/perjalanan',
    schema: journeySchema,
    contentHtml: `
      <main class="detail-page-wrap">
        <div class="container">
          <header class="detail-header-block">
            <h1 class="detail-title">Perjalanan Saya Mempelajari Pemrograman &amp; Membangun Produk Digital</h1>
            <p class="detail-lead">Sebuah catatan reflektif mengenai bagaimana saya memulai belajar coding dari nol, menempuh pendidikan di <strong>SMKN 1 Talaga</strong>, menghadapi tantangan teknis, dan secara konsisten membangun produk yang bermanfaat nyata.</p>
          </header>
          <article class="detail-main-col">
            <section class="detail-card" style="margin-bottom: 2rem;">
              <h2>01. Eksplorasi Awal: Mikrokontroler Arduino &amp; ESP</h2>
              <p>Perjalanan saya bermula melalui eksplorasi perangkat keras dan mikrokontroler: Arduino Uno dan modul ESP (IoT). Dari melihat sebaris kode C++ mampu menggerakkan sensor fisik dan mengirim data nirkabel, rasa ingin tahu saya berkembang pesat ke ranah rekayasa perangkat lunak hingga merakit robot suara AI <a href="/proyek/aleksa-robot-ai">ALEKSA (ESP32-S3 &amp; Xiaozhi)</a>.</p>
              <ul>
                <li>Bereksperimen dengan modul ESP8266/ESP32 dan pemrograman firmware C++</li>
                <li>Memahami alur data serial, logika percabangan, dan alokasi memori hardware</li>
                <li>Menyelesaikan sertifikasi dasar dan fondasi algoritma pemrograman</li>
              </ul>
            </section>
            <section class="detail-card" style="margin-bottom: 2rem;">
              <h2>02. Memperkuat Fondasi di SMKN 1 Talaga</h2>
              <p>Untuk memperkuat fondasi teknis secara formal, saya menempuh pendidikan kejuruan di <strong>SMKN 1 Talaga</strong>. Pendidikan kejuruan memberi saya pemahaman terstruktur mengenai diagram alur (flowchart), algoritma, pemodelan data relasional, serta etika profesi pengembang perangkat lunak. Simak rinciannya di halaman <a href="/pendidikan">Pendidikan</a>.</p>
              <ul>
                <li>Memahami disiplin version control dengan Git dan repositori GitHub</li>
                <li>Mempelajari dasar arsitektur backend menggunakan PHP dan konsep MVC</li>
                <li>Menyeimbangkan tugas kurikulum sekolah dengan pengerjaan proyek mandiri</li>
              </ul>
            </section>
            <section class="detail-card" style="margin-bottom: 2rem;">
              <h2>03. Merancang &amp; Merilis Produk Nyata: LifeHub AI, AURA GLOBAL &amp; OmniSphere</h2>
              <p>Saya merasa tidak cukup hanya membuat latihan kode yang disimpan di komputer lokal. Dari ide kebutuhan ruang kerja pribadi yang ringkas, saya mengembangkan <a href="/proyek/lifehub-ai">LifeHub AI Workspace</a> menggunakan React, Tailwind CSS, Supabase, dan arsitektur PWA, membangun <a href="/proyek/aura-global">AURA GLOBAL Web Studio</a> untuk kebutuhan website bisnis, serta mengembangkan aplikasi pemutar musik Android <a href="/proyek/omnisphere">OmniSphere</a> berbasis Flutter.</p>
              <ul>
                <li>Menghadapi tantangan sinkronisasi state dan mode offline PWA pada LifeHub AI</li>
                <li>Menerapkan mode tamu (guest mode) agar aplikasi bisa dicoba instan tanpa registrasi paksa</li>
                <li>Merilis aplikasi web publik di <a href="https://lifehub-ai.my.id/">lifehub-ai.my.id</a> dan <a href="https://auraglobal.my.id/">auraglobal.my.id</a></li>
              </ul>
            </section>
            <section class="detail-card" style="margin-bottom: 2rem;">
              <h2>04. Mendalami Keamanan Siber (Cybersecurity) &amp; Jaringan</h2>
              <p>Menyadari pentingnya aspek pertahanan sistem saat perangkat terhubung ke internet, saya mendalami arsitektur cybersecurity melalui pelatihan internasional hingga meraih kredensial Fortinet NSE 3, FortiGate 7.6 Operator, dan Cisco Networking Academy Cybersecurity. Lihat seluruh arsipnya di <a href="/sertifikat">Sertifikat &amp; Kredensial</a>.</p>
              <ul>
                <li>Memahami arsitektur keamanan jaringan bertingkat dan mitigasi risiko</li>
                <li>Sertifikasi Fortinet NSE 3 Certified in Cybersecurity &amp; FortiGate 7.6 Operator</li>
                <li>Sertifikasi Cisco Networking Academy: Introduction to Cybersecurity</li>
              </ul>
            </section>
            <section class="detail-card" style="margin-bottom: 2rem;">
              <h2>05. Eksplorasi Konsep Multi-Agent: NEXUS AI OFFICE</h2>
              <p>Saya juga merancang konsep arsitektur ruang kerja kolaboratif multi-agent <a href="/proyek/nexus-ai-office">NEXUS AI OFFICE</a>, di mana beberapa agen cerdas bekerja sama dalam satu workspace bersama. Proyek ini merupakan eksplorasi konseptual dan prototipe visual yang terus saya pelajari seiring perkembangan teknologi AI.</p>
              <ul>
                <li>Merumuskan diagram alur kerja pembagian tugas antar-node cerdas</li>
                <li>Mempelajari integrasi API model bahasa dan prompt engineering terstruktur</li>
                <li>Menjaga kejujuran teknis dengan membedakan tahap konsep desain dari implementasi nyata</li>
              </ul>
            </section>
            <section class="detail-card" style="margin-bottom: 2rem;">
              <h2>Tantangan Nyata &amp; Nilai yang Saya Pegang</h2>
              <p>Perjalanan belajar teknologi menuntut ketekunan dalam melacak error dan kedisiplinan membagi waktu. Tiga prinsip yang saya pegang adalah kejujuran teknis, ketekunan memecahkan masalah, dan orientasi pada nilai nyata bagi pengguna.</p>
              <p>Jelajahi halaman terkait: <a href="/profil">Profil Lengkap</a> · <a href="/proyek">Katalog Karya</a> · <a href="/layanan">Layanan Web</a> · <a href="/blog">Artikel &amp; Studi Kasus</a> · <a href="/kontak">Kontak Resmi</a>.</p>
            </section>
          </article>
        </div>
      </main>
    `,
  })

  // 4. KATALOG KARYA (/proyek)
  const projectsSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Karya & Proyek Digital – Reski Setiawan',
    description: 'Katalog proyek Reski Setiawan: OmniSphere (Flutter Android), AURA GLOBAL Web Studio, LifeHub AI Workspace, NEXUS AI OFFICE, dan robot AI ALEKSA.',
    url: `${SITE_URL}/proyek`,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: projectsData.length,
      itemListElement: projectsData.map((p, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        url: `${SITE_URL}/proyek/${p.slug}`,
        name: p.title,
        description: p.oneLiner,
      })),
    },
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Beranda', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Karya & Proyek', item: `${SITE_URL}/proyek` },
      ],
    },
  }

  writeRoute('/proyek', {
    title: 'Karya & Proyek Digital – Reski Setiawan',
    description: 'Katalog proyek Reski Setiawan: OmniSphere (Flutter Android), AURA GLOBAL Web Studio, LifeHub AI Workspace, NEXUS AI OFFICE, dan robot AI ALEKSA.',
    path: '/proyek',
    schema: projectsSchema,
    contentHtml: `
      <main class="detail-page-wrap">
        <div class="container">
          <header class="detail-header-block">
            <h1 class="detail-title">Katalog Karya &amp; Proyek Digital</h1>
            <p class="detail-lead">Daftar aplikasi Android, website bisnis, produk digital, dan proyek AI yang saya kembangkan.</p>
          </header>
          <div class="projects-list">
            ${projectsData
              .map(
                (p) => `
              <article class="project-item" style="margin-bottom: 2.5rem;">
                ${p.image ? `
                <figure class="project-media-figure" style="margin: 0 0 1rem 0;">
                  <picture>
                    <source srcset="${SITE_URL}${p.image}" type="image/webp" />
                    <img src="${SITE_URL}${p.imageJpg || p.image}" alt="${escapeHtml(p.imageAlt || `${p.title} - Karya Reski Setiawan`)}" title="${escapeHtml(p.title)} - Reski Setiawan" width="${p.imageWidth}" height="${p.imageHeight}" loading="lazy" style="max-width: 100%; height: auto; border-radius: 8px; display: block;" />
                  </picture>
                  <figcaption style="font-size: 0.85rem; color: #64748b; margin-top: 0.5rem;">${escapeHtml(p.title)}: ${escapeHtml(p.oneLiner)}</figcaption>
                </figure>
                ` : ''}
                <h2><a href="/proyek/${p.slug}">${escapeHtml(p.title)}</a></h2>
                <p>${escapeHtml(p.oneLiner)}</p>
                <p>Teknologi: ${escapeHtml(p.tech)}</p>
              </article>
            `
              )
              .join('')}
          </div>
        </div>
      </main>
    `,
  })

  // 5. DETAIL SETIAP PROYEK (/proyek/:slug)
  for (const p of projectsData) {
    const sType = p.schemaType || (p.isConcept ? 'CreativeWork' : 'SoftwareApplication')
    const ogImg = p.ogImage || p.image || '/images/og-image.png'
    const pageTitle =
      p.slug === 'omnisphere'
        ? 'OmniSphere – Pemutar Musik Android | Reski Setiawan'
        : p.slug === 'aleksa-robot-ai'
          ? 'ALEKSA, Robot Asisten Suara AI | Reski Setiawan'
          : `${p.title} | Reski Setiawan`

    const pSchema = {
      '@context': 'https://schema.org',
      '@type': sType,
      name: p.title,
      description: p.oneLiner,
      url: `${SITE_URL}/proyek/${p.slug}`,
      image: {
        '@type': 'ImageObject',
        url: `${SITE_URL}${ogImg}`,
        contentUrl: `${SITE_URL}${ogImg}`,
        caption: `${p.title} - Karya Proyek Reski Setiawan`,
        creditText: siteConfig.name,
        creator: { '@id': `${SITE_URL}/#person` },
      },
      author: { '@type': 'Person', '@id': `${SITE_URL}/#person`, name: siteConfig.name },
      creator: { '@type': 'Person', '@id': `${SITE_URL}/#person`, name: siteConfig.name },
      ...(sType === 'SoftwareApplication' && {
        applicationCategory: p.applicationCategory || 'MultimediaApplication',
        operatingSystem: p.operatingSystem || 'Android',
      }),
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Beranda', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Karya', item: `${SITE_URL}/proyek` },
          { '@type': 'ListItem', position: 3, name: p.title, item: `${SITE_URL}/proyek/${p.slug}` },
        ],
      },
    }

    const otherProjectLinks = projectsData
      .filter((other) => other.slug !== p.slug)
      .map((other) => `<li><a href="/proyek/${other.slug}">${escapeHtml(other.title)}</a> — ${escapeHtml(other.oneLiner)}</li>`)
      .join('')

    writeRoute(`/proyek/${p.slug}`, {
      title: pageTitle,
      description: p.oneLiner,
      path: `/proyek/${p.slug}`,
      image: ogImg,
      schema: pSchema,
      contentHtml: `
        <main class="detail-page-wrap">
          <div class="container">
            <header class="detail-header-block">
              <h1 class="detail-title">${escapeHtml(p.title)}</h1>
              <p class="detail-lead">${escapeHtml(p.oneLiner)}</p>
            </header>
            <article class="detail-main-col">
              ${p.image ? `
              <figure class="detail-hero-figure" style="margin: 0 0 2rem 0;">
                <picture>
                  <source srcset="${SITE_URL}${p.image}" type="image/webp" />
                  <img src="${SITE_URL}${p.imageJpg || p.image}" alt="${escapeHtml(p.imageAlt || `${p.title} - Karya Proyek Reski Setiawan`)}" title="${escapeHtml(p.title)} - Reski Setiawan" width="${p.imageWidth}" height="${p.imageHeight}" loading="eager" style="max-width: 100%; height: auto; border-radius: 12px; display: block;" />
                </picture>
                <figcaption style="font-size: 0.85rem; color: #64748b; margin-top: 0.5rem;">${escapeHtml(p.title)} — ${escapeHtml(p.oneLiner)}</figcaption>
              </figure>
              ` : ''}
              <section>
                <h2>Ringkasan Proyek</h2>
                <p>${escapeHtml(p.summary)}</p>
              </section>
              ${p.architecture && p.architecture.length > 0 ? `
              <section>
                <h2>Arsitektur &amp; Alur Teknologi</h2>
                ${p.architecture.map((layer) => `
                  <div>
                    <h3>${escapeHtml(layer.layer)}</h3>
                    <p>${escapeHtml(layer.detail)}</p>
                  </div>
                `).join('')}
              </section>
              ` : ''}
              ${p.baseVsCustom ? `
              <section>
                <h2>Basis XiaoZhi vs Modifikasi ALEKSA</h2>
                <h3>${escapeHtml(p.baseVsCustom.baseTitle)}</h3>
                <ul>
                  ${p.baseVsCustom.baseItems.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
                </ul>
                <h3>${escapeHtml(p.baseVsCustom.customTitle)}</h3>
                <ul>
                  ${p.baseVsCustom.customItems.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
                </ul>
              </section>
              ` : ''}
              ${p.hardwareStack && p.hardwareStack.length > 0 ? `
              <section>
                <h2>Perangkat Keras &amp; Arsitektur Firmware</h2>
                <ul>
                  ${p.hardwareStack.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
                </ul>
              </section>
              ` : ''}
              ${p.features && p.features.length > 0 ? `
              <section>
                <h2>Fitur Utama yang Tersedia</h2>
                <ul>
                  ${p.features.map((f) => `<li>${escapeHtml(f)}</li>`).join('')}
                </ul>
              </section>
              ` : ''}
              ${p.slug === 'omnisphere' && omnisphereConfig.screenshots.length > 0 ? `
              <section>
                <h2>Galeri Tangkapan Layar (3 Foto Asli)</h2>
                <div>
                  ${omnisphereConfig.screenshots.map((shot) => `
                    <figure style="margin: 0 0 1.5rem 0;">
                      <picture>
                        <source srcset="${SITE_URL}${shot.src}" type="image/webp" />
                        <img src="${SITE_URL}${shot.fallbackSrc || shot.src}" alt="${escapeHtml(shot.altId)}" width="${shot.width}" height="${shot.height}" loading="lazy" style="max-width: 320px; width: 100%; height: auto; border-radius: 12px; display: block;" />
                      </picture>
                      <figcaption style="font-size: 0.85rem; color: #64748b; margin-top: 0.4rem;"><strong>${escapeHtml(shot.titleId)}</strong> — ${escapeHtml(shot.captionId)}</figcaption>
                    </figure>
                  `).join('')}
                </div>
              </section>
              <section>
                <h2>Video Demonstrasi</h2>
                <figure style="margin: 0 0 1.5rem 0;">
                  <video controls preload="metadata" playsinline poster="${SITE_URL}${omnisphereConfig.demoVideoPoster}" width="${omnisphereConfig.demoVideoWidth}" height="${omnisphereConfig.demoVideoHeight}" style="max-width: 340px; width: 100%; height: auto; border-radius: 14px; display: block;">
                    <source src="${SITE_URL}${omnisphereConfig.demoVideoUrl}" type="video/mp4" />
                  </video>
                  <figcaption style="font-size: 0.85rem; color: #64748b; margin-top: 0.4rem;">${escapeHtml(omnisphereConfig.demoVideoCaptionId)}</figcaption>
                </figure>
              </section>
              ` : ''}
              ${p.challenges && p.challenges.length > 0 ? `
              <section>
                <h2>Tantangan Teknis &amp; Penyelesaian</h2>
                <ul>
                  ${p.challenges.map((c) => `<li>${escapeHtml(c)}</li>`).join('')}
                </ul>
              </section>
              ` : ''}
              ${p.implementationStatus ? `
              <section>
                <h2>Tingkat Implementasi &amp; Pengujian</h2>
                <ul>
                  <li><strong>Sudah Diimplementasikan:</strong> ${escapeHtml(p.implementationStatus.implemented.join(' '))}</li>
                  <li><strong>Sudah Diuji:</strong> ${escapeHtml(p.implementationStatus.tested.join(' '))}</li>
                  <li><strong>Masih Dalam Pengembangan:</strong> ${escapeHtml(p.implementationStatus.inDevelopment.join(' '))}</li>
                  <li><strong>Belum Diuji Menyeluruh / Catatan:</strong> ${escapeHtml(p.implementationStatus.notFullyTested.join(' '))}</li>
                </ul>
              </section>
              ` : ''}
              ${p.provenRole ? `
              <section>
                <h2>Kontribusi Saya &amp; Rekayasa</h2>
                <p>${escapeHtml(p.provenRole)}</p>
              </section>
              ` : ''}
              ${p.scope && p.scope.length > 0 ? `
              <section>
                <h2>Ruang Lingkup</h2>
                <ul>
                  ${p.scope.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}
                </ul>
              </section>
              ` : ''}
              <p>Status: ${escapeHtml(p.status)} | Teknologi: ${escapeHtml(p.tech)}</p>
              ${p.slug === 'omnisphere' ? `
              <section id="unduh-omnisphere">
                <h2>Unduh OmniSphere (Android ${escapeHtml(omnisphereConfig.releaseVersion)})</h2>
                ${omnisphereConfig.apkVariants.filter((v) => v.downloadUrl).map((v) => `
                  <p><strong>${escapeHtml(v.nameId)}</strong> (${escapeHtml(v.size || '')}) — ${escapeHtml(v.descriptionId)}</p>
                  <p><a href="${escapeHtml(v.downloadUrl)}" target="_blank" rel="noopener noreferrer">Unduh OmniSphere ${escapeHtml(v.version || omnisphereConfig.releaseVersion)} APK via MediaFire ↓</a></p>
                `).join('')}
                <p>Petunjuk pemasangan: unduh lewat Google Chrome, buka berkas APK dari notifikasi unduhan, izinkan pemasangan dari sumber tidak dikenal untuk aplikasi pembuka file, dan pilih Tetap instal bila peringatan Play Protect muncul.</p>
              </section>
              ` : ''}
              ${p.slug === 'lifehub-ai' ? `
              <div class="project-related-articles" style="margin-top: 1.5rem; padding: 1.25rem; background: rgba(59, 130, 246, 0.05); border-left: 4px solid #3b82f6; border-radius: 4px;">
                <h3 style="margin: 0 0 0.5rem 0;">Dokumentasi Rekayasa Terkait:</h3>
                <p style="margin: 0;">Pelajari rincian teknis pada artikel <a href="/blog/membangun-lifehub-ai-personal-workspace-pwa">Studi Kasus Teknis LifeHub AI</a> dan <a href="/blog/cara-reski-setiawan-merancang-lifehub-ai-solo-developer">Cara Merancang LifeHub AI sebagai Solo Developer</a>.</p>
              </div>
              ` : ''}
              ${p.slug === 'nexus-ai-office' ? `
              <div class="project-related-articles" style="margin-top: 1.5rem; padding: 1.25rem; background: rgba(168, 85, 247, 0.05); border-left: 4px solid #a855f7; border-radius: 4px;">
                <h3 style="margin: 0 0 0.5rem 0;">Riset Arsitektur Terkait:</h3>
                <p style="margin: 0;">Baca telaah arsitektur di artikel <a href="/blog/arsitektur-nexus-ai-office-kantor-ai-multi-agent">NEXUS AI OFFICE: Eksplorasi Konsep Kantor Berbasis AI Agent</a>.</p>
              </div>
              ` : ''}
              <section style="margin-top: 2rem;">
                <h2>Karya Lainnya</h2>
                <ul>${otherProjectLinks}</ul>
              </section>
            </article>
          </div>
        </main>
      `,
    })
  }

  // 6. KATALOG LAYANAN (/layanan)
  const servicesSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'Layanan Pembuatan Website & Web Dev – Reski Setiawan',
    description: 'Layanan rekayasa web modern, performa tinggi, dan optimasi arsitektur digital oleh Reski Setiawan.',
    url: `${SITE_URL}/layanan`,
    provider: { '@type': 'Person', '@id': `${SITE_URL}/#person`, name: siteConfig.name },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Katalog Layanan Web Reski Setiawan',
      itemListElement: servicesData.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.title, description: s.shortDesc },
      })),
    },
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Beranda', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Layanan', item: `${SITE_URL}/layanan` },
      ],
    },
  }

  writeRoute('/layanan', {
    title: 'Layanan Pembuatan Website & Web Dev – Reski Setiawan',
    description: 'Layanan rekayasa web modern, performa tinggi, dan optimasi arsitektur digital oleh Reski Setiawan.',
    path: '/layanan',
    schema: servicesSchema,
    contentHtml: `
      <main class="detail-page-wrap">
        <div class="container">
          <header class="detail-header-block">
            <h1 class="detail-title">Layanan Pembuatan Website & Solusi Web</h1>
            <p class="detail-lead">Layanan rekayasa web modern dan performa tinggi untuk menghadirkan website kredibel, cepat diakses, dan berstruktur rapi.</p>
          </header>
          <div class="services-list">
            ${servicesData
              .map(
                (s) => `
              <article class="service-item">
                <h2><a href="/layanan/${s.slug}">${escapeHtml(s.title)}</a></h2>
                <p>${escapeHtml(s.shortDesc)}</p>
              </article>
            `
              )
              .join('')}
          </div>
        </div>
      </main>
    `,
  })

  // 7. DETAIL SETIAP LAYANAN (/layanan/:slug)
  for (const s of servicesData) {
    const sSchema = {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: s.title,
      description: s.shortDesc,
      url: `${SITE_URL}/layanan/${s.slug}`,
      provider: { '@type': 'Person', '@id': `${SITE_URL}/#person`, name: siteConfig.name },
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Beranda', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Layanan', item: `${SITE_URL}/layanan` },
          { '@type': 'ListItem', position: 3, name: s.title, item: `${SITE_URL}/layanan/${s.slug}` },
        ],
      },
    }

    writeRoute(`/layanan/${s.slug}`, {
      title: `${s.title} – Layanan Reski Setiawan`,
      description: s.shortDesc,
      path: `/layanan/${s.slug}`,
      schema: sSchema,
      contentHtml: `
        <main class="detail-page-wrap">
          <div class="container">
            <header class="detail-header-block">
              <h1 class="detail-title">${escapeHtml(s.title)}</h1>
              <p class="detail-lead">${escapeHtml(s.shortDesc)}</p>
            </header>
            <article class="detail-main-col">
              <section>
                <h2>Ringkasan Layanan</h2>
                <p>${escapeHtml(s.summary)}</p>
                <p><strong>Manfaat:</strong> ${escapeHtml(s.clientBenefit)}</p>
              </section>
              <section>
                <h2>Peran &amp; Implementasi</h2>
                <p>${escapeHtml(s.provenRole)}</p>
              </section>
              <section>
                <h2>Ruang Lingkup &amp; Cakupan Layanan</h2>
                <ul>
                  ${(s.scope || []).map((d) => `<li>${escapeHtml(d)}</li>`).join('')}
                </ul>
              </section>
              ${s.suitableFor && s.suitableFor.length > 0 ? `
              <section>
                <h2>Cocok untuk Siapa?</h2>
                <ul>
                  ${s.suitableFor.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
                </ul>
              </section>
              ` : ''}
              ${s.workflow && s.workflow.length > 0 ? `
              <section>
                <h2>Alur Pengerjaan</h2>
                <ol>
                  ${s.workflow.map((step) => `<li>${escapeHtml(step)}</li>`).join('')}
                </ol>
              </section>
              ` : ''}
              ${s.deliverables && s.deliverables.length > 0 ? `
              <section>
                <h2>Hasil yang Diterima (Deliverables)</h2>
                <ul>
                  ${s.deliverables.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
                </ul>
              </section>
              ` : ''}
              <section>
                <h2>Teknologi &amp; Referensi Terkait</h2>
                <p>Teknologi: ${escapeHtml((s.tech || []).join(', '))}</p>
                <ul>
                  ${(s.relatedLinks || []).map((lnk) => `<li><a href="${lnk.to}">${escapeHtml(lnk.label)}</a></li>`).join('')}
                  <li><a href="/layanan">Kembali ke Katalog Layanan</a></li>
                  <li><a href="/kontak">Diskusikan Kebutuhan Website (Kontak Resmi)</a></li>
                </ul>
              </section>
            </article>
          </div>
        </main>
      `,
    })
  }

  // 8. SERTIFIKAT & KREDENSIAL (/sertifikat)
  const certsSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Kredensial dan Sertifikasi Terverifikasi Reski Setiawan',
    description: 'Daftar 8 sertifikasi profesional resmi Reski Setiawan di bidang AI, Cybersecurity, Web Development, dan Programming.',
    numberOfItems: certificatesData.length,
    itemListElement: certificatesData.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      item: {
        '@type': 'EducationalOccupationalCredential',
        name: item.title,
        credentialCategory: item.category,
        recognizedBy: { '@type': 'Organization', name: item.issuer },
        image: {
          '@type': 'ImageObject',
          url: `${SITE_URL}${item.image}`,
          contentUrl: `${SITE_URL}${item.image}`,
          width: item.width,
          height: item.height,
          caption: `Sertifikat ${item.title} - ${item.issuer} - Reski Setiawan`,
          description: item.description,
          creditText: siteConfig.name,
          creator: { '@id': `${SITE_URL}/#person` },
        },
        about: item.description,
      },
    })),
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Beranda', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Sertifikat & Kredensial', item: `${SITE_URL}/sertifikat` },
      ],
    },
  }

  writeRoute('/sertifikat', {
    title: 'Sertifikat & Kredensial Terverifikasi – Reski Setiawan',
    description: 'Daftar 8 sertifikasi terverifikasi Reski Setiawan dari Dicoding, Fortinet, Google, Cisco, SoloLearn, freeCodeCamp, dan IBM di bidang AI, Cyber, & Web.',
    path: '/sertifikat',
    image: '/images/sertifikat/sertifikat-dicoding-belajar-dasar-ai-reski-setiawan.webp',
    schema: certsSchema,
    contentHtml: `
      <main class="certificates-page-wrap">
        <div class="certificates-page-container">
          <header class="cert-page-header">
            <h1 class="cert-header-title">Kredensial & Sertifikasi Terverifikasi</h1>
            <p class="cert-header-subtitle">Bukti kompetensi teknis dari berbagai institusi global dan penyedia pelatihan terstandar internasional.</p>
          </header>
          <div class="cert-grid">
            ${certificatesData
              .map(
                (c) => `
              <article class="cert-item-card" style="margin-bottom: 2.5rem;">
                <figure class="cert-card-media" style="margin: 0 0 1.25rem 0;">
                  <picture>
                    <source srcset="${SITE_URL}${c.image}" type="image/webp" />
                    <img src="${SITE_URL}${c.imageJpg || c.image}" alt="${escapeHtml(c.alt || `Sertifikat ${c.title} - ${c.issuer} - Reski Setiawan`)}" title="${escapeHtml(c.title)} - Reski Setiawan" width="${c.width}" height="${c.height}" loading="eager" decoding="async" style="width: 100%; height: auto; border-radius: 8px; display: block;" />
                  </picture>
                  <figcaption style="font-size: 0.85rem; color: #64748b; margin-top: 0.5rem; text-align: left;">Sertifikat Resmi ${escapeHtml(c.title)} (${escapeHtml(c.issuer)}) milik Reski Setiawan</figcaption>
                </figure>
                <h2>${escapeHtml(c.title)}</h2>
                <p><strong>Penerbit:</strong> ${escapeHtml(c.issuer)} (${escapeHtml(c.date)})</p>
                <p>${escapeHtml(c.description)}</p>
                <p>Keahlian: ${escapeHtml(c.skills.join(', '))}</p>
              </article>
            `
              )
              .join('')}
          </div>
        </div>
      </main>
    `,
  })

  // 9. BLOG INDEX (/blog)
  const blogListSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Kumpulan Artikel & Studi Kasus Reski Setiawan',
    description: 'Dokumentasi pengembangan perangkat lunak, studi kasus LifeHub AI, arsitektur NEXUS AI OFFICE, eksperimen mikrokontroler IoT, keamanan siber, dan praktik Rekayasa Perangkat Lunak.',
    url: `${SITE_URL}/blog`,
    author: {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: siteConfig.name,
      jobTitle: siteConfig.role,
      affiliation: {
        '@type': 'EducationalOrganization',
        name: 'SMKN 1 Talaga',
        department: 'Rekayasa Perangkat Lunak',
      },
    },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: articlesData.length,
      itemListElement: articlesData.map((art, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        url: `${SITE_URL}/blog/${art.slug}`,
        name: art.title,
        description: art.excerpt,
      })),
    },
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Beranda', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Blog & Studi Kasus', item: `${SITE_URL}/blog` },
      ],
    },
  }

  writeRoute('/blog', {
    title: 'Blog & Studi Kasus – Reski Setiawan',
    description: 'Artikel dan studi kasus teknis Reski Setiawan: profil perjalanan software engineering, solo dev LifeHub AI, arsitektur NEXUS AI OFFICE, IoT Arduino/ESP, dan Cybersecurity.',
    path: '/blog',
    schema: blogListSchema,
    contentHtml: `
      <main class="blog-page-wrap">
        <div class="blog-page-container">
          <header class="blog-page-header">
            <span class="blog-header-slash">/ INSIGHTS &amp; ARTIKEL</span>
            <h1 class="blog-header-title">Studi Kasus, Esai &amp; Wawasan Teknis</h1>
            <p class="blog-header-subtitle">Catatan mendalam seputar perancangan produk digital mandiri, arsitektur sistem kecerdasan buatan, eksplorasi web studio, dan pengalaman belajar rekayasa perangkat lunak.</p>
            <p class="blog-total-badge" style="font-size: 0.9rem; color: #64748b; font-weight: 600; margin-top: 0.5rem;">Total ${articlesData.length} Artikel &amp; Studi Kasus Terbit</p>
          </header>
          <div class="blog-articles-grid">
            ${articlesData
              .map(
                (a) => `
              <article class="blog-card" style="margin-bottom: 2.5rem;">
                ${a.coverImage ? `
                <figure class="blog-card-media" style="margin: 0 0 1rem 0;">
                  <img src="${SITE_URL}${a.coverImage}" alt="${escapeHtml(a.title)} - Artikel Reski Setiawan" width="640" height="360" loading="lazy" style="width: 100%; height: auto; border-radius: 8px; display: block;" />
                </figure>
                ` : ''}
                <div class="blog-card-meta-row" style="font-size: 0.85rem; color: #64748b; margin-bottom: 0.5rem;">
                  <span class="blog-card-tag" style="font-weight: 700; color: #0284c7;">${escapeHtml(a.category)}</span> · <span>${escapeHtml(a.readTime)}</span> · <span>${escapeHtml(a.publishedDate)}</span>
                </div>
                <h2><a href="/blog/${a.slug}">${escapeHtml(a.title)}</a></h2>
                <p>${escapeHtml(a.excerpt)}</p>
              </article>
            `
              )
              .join('')}
          </div>
        </div>
      </main>
    `,
  })

  // 10. DETAIL SETIAP ARTIKEL (/blog/:slug)
  for (const a of articlesData) {
    const artSchema = {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_URL}/blog/${a.slug}` },
      url: `${SITE_URL}/blog/${a.slug}`,
      headline: a.title,
      description: a.excerpt,
      image: `${SITE_URL}${a.coverImage}`,
      datePublished: a.publishedDate,
      dateModified: a.lastModified,
      author: {
        '@type': 'Person',
        '@id': `${SITE_URL}/#person`,
        name: a.author.name,
        jobTitle: a.author.role,
        url: `${SITE_URL}/profil`,
        sameAs: getVerifiedSameAs(),
      },
      publisher: {
        '@type': 'Person',
        '@id': `${SITE_URL}/#person`,
        name: siteConfig.name,
        url: `${SITE_URL}/profil`,
      },
      keywords: a.keywords.join(', '),
      articleSection: a.category,
      inLanguage: 'id-ID',
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Beranda', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
          { '@type': 'ListItem', position: 3, name: a.title, item: `${SITE_URL}/blog/${a.slug}` },
        ],
      },
    }

    writeRoute(`/blog/${a.slug}`, {
      title: `${a.title} – Reski Setiawan`,
      description: a.excerpt,
      path: `/blog/${a.slug}`,
      image: a.coverImage,
      type: 'article',
      schema: artSchema,
      contentHtml: `
        <article class="article-page-wrap">
          <div class="article-container">
            <header class="article-header">
              <h1 class="article-title">${escapeHtml(a.title)}</h1>
              <p class="article-meta">Oleh <strong>${escapeHtml(a.author.name)}</strong> · ${escapeHtml(a.readTime)} · ${escapeHtml(a.category)}</p>
            </header>
            <div class="article-body">
              ${a.coverImage ? `
              <figure class="article-cover-figure" style="margin: 0 0 1.5rem 0;">
                <img src="${SITE_URL}${a.coverImage}" alt="${escapeHtml(a.title)} - Artikel Reski Setiawan" width="1200" height="675" loading="eager" style="width: 100%; height: auto; border-radius: 12px; display: block;" />
                <figcaption style="font-size: 0.85rem; color: #64748b; margin-top: 0.5rem;">${escapeHtml(a.title)}</figcaption>
              </figure>
              ` : ''}
              <p class="article-lead">${escapeHtml(a.excerpt)}</p>
              <div class="article-markdown-rendered">
                ${a.content
                  .split('\n\n')
                  .map((par) => {
                    const trimmed = par.trim()
                    if (trimmed.startsWith('## ')) return `<h2>${escapeHtml(trimmed.slice(3))}</h2>`
                    if (trimmed.startsWith('### ')) return `<h3>${escapeHtml(trimmed.slice(4))}</h3>`
                    if (trimmed.startsWith('- ')) return `<ul>${trimmed.split('\n').map((li) => `<li>${escapeHtml(li.replace(/^[-*]\s*/, ''))}</li>`).join('')}</ul>`
                    return `<p>${escapeHtml(trimmed)}</p>`
                  })
                  .join('')}
              </div>
              <footer class="article-bottom-bio" style="margin-top: 3rem; padding: 1.5rem; background: rgba(0,0,0,0.02); border-radius: 8px;">
                <h2>Ditulis oleh <a href="${SITE_URL}/profil">Reski Setiawan</a></h2>
                <p>
                  <a href="${SITE_URL}/">Software Developer &amp; Web Developer</a> dari Majalengka, Jawa Barat (Siswa SMKN 1 Talaga — Rekayasa Perangkat Lunak). Pengembang OmniSphere, AURA GLOBAL Web Studio, LifeHub AI, dan robot AI ALEKSA. Pelajari lebih lanjut di <a href="${SITE_URL}/profil">profil lengkap</a> atau jelajahi <a href="${SITE_URL}/proyek">katalog karya</a>.
                </p>
              </footer>
              <aside class="article-related-section" aria-label="Artikel terkait" style="margin-top: 3rem;">
                <h2>Baca Artikel Lainnya</h2>
                <div class="related-articles-list">
                  ${articlesData
                    .filter((rel) => rel.id !== a.id)
                    .sort((x, y) => (x.category === a.category ? -1 : y.category === a.category ? 1 : 0))
                    .slice(0, 3)
                    .map((rel) => `
                      <article class="related-card" style="margin-bottom: 1.5rem; padding: 1rem; border: 1px solid #e2e8f0; border-radius: 8px;">
                        <span class="related-card-category" style="font-size: 0.8rem; color: #10b981; font-weight: 600;">${escapeHtml(rel.category)}</span>
                        <h3 style="margin: 0.5rem 0;"><a href="/blog/${rel.slug}">${escapeHtml(rel.title)}</a></h3>
                        <p style="font-size: 0.9rem; color: #64748b; margin: 0;">${escapeHtml(rel.excerpt)}</p>
                      </article>
                    `).join('')}
                </div>
              </aside>
            </div>
          </div>
        </article>
      `,
    })
  }

  // 11. DETAIL AREA FOKUS (/area-fokus/:slug)
  // Catatan: Rute /pengalaman/:slug telah dikonsolidasikan via 301 redirect ke /proyek/:slug
  for (const area of focusAreasData) {
    const aSchema = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: area.title,
      description: area.oneLiner,
      url: `${SITE_URL}/area-fokus/${area.slug}`,
      image: area.image ? `${SITE_URL}${area.image}` : `${SITE_URL}/images/og-image.png`,
      author: { '@type': 'Person', '@id': `${SITE_URL}/#person`, name: siteConfig.name, url: `${SITE_URL}/profil` },
      publisher: { '@type': 'Person', '@id': `${SITE_URL}/#person`, name: siteConfig.name, url: `${SITE_URL}/profil` },
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Beranda', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Area Fokus', item: `${SITE_URL}/#certificates` },
          { '@type': 'ListItem', position: 3, name: area.title, item: `${SITE_URL}/area-fokus/${area.slug}` },
        ],
      },
    }

    writeRoute(`/area-fokus/${area.slug}`, {
      title: `${area.title} – Jalur Belajar Reski Setiawan`,
      description: area.oneLiner,
      path: `/area-fokus/${area.slug}`,
      image: area.image,
      schema: aSchema,
      contentHtml: `
        <main class="detail-page-wrap">
          <div class="container">
            <header class="detail-header-block">
              <h1 class="detail-title">${escapeHtml(area.title)}</h1>
              <p class="detail-lead">${escapeHtml(area.oneLiner)}</p>
            </header>
            <article class="detail-main-col">
              ${area.image ? `
              <figure class="detail-hero-figure" style="margin: 0 0 2rem 0;">
                <img src="${SITE_URL}${area.image}" alt="${escapeHtml(area.imageAlt || `${area.title} - Reski Setiawan`)}" title="${escapeHtml(area.title)} - Reski Setiawan" width="800" height="600" loading="eager" style="width: 100%; height: auto; border-radius: 12px; display: block;" />
                <figcaption style="font-size: 0.85rem; color: #64748b; margin-top: 0.5rem;">Eksplorasi ${escapeHtml(area.title)} oleh Reski Setiawan</figcaption>
              </figure>
              ` : ''}
              <section>
                <h2>Ringkasan Area Fokus</h2>
                <p>${escapeHtml(area.summary)}</p>
                <p>${escapeHtml(area.provenRole)}</p>
              </section>
              ${area.practicalExamples && area.practicalExamples.length > 0 ? `
              <section>
                <h2>Implementasi &amp; Eksperimen Nyata</h2>
                <ul>
                  ${area.practicalExamples.map((ex) => `<li>${escapeHtml(ex)}</li>`).join('')}
                </ul>
              </section>
              ` : ''}
              <section>
                <h2>Cakupan &amp; Topik Teknis</h2>
                <ul>
                  ${(area.scope || []).map((t) => `<li>${escapeHtml(t)}</li>`).join('')}
                </ul>
                <p>Teknologi &amp; Konsep: ${escapeHtml((area.tech || []).join(', '))}</p>
              </section>
              <section>
                <h2>Proyek, Sertifikasi &amp; Dokumentasi Terkait</h2>
                ${area.relatedProjects && area.relatedProjects.length > 0 ? `
                <h3>Proyek Terkait</h3>
                <ul>
                  ${area.relatedProjects.map((p) => `<li><a href="${p.to}">${escapeHtml(p.title)}</a></li>`).join('')}
                </ul>
                ` : ''}
                ${area.relatedCertifications && area.relatedCertifications.length > 0 ? `
                <h3>Sertifikasi Terverifikasi</h3>
                <ul>
                  ${area.relatedCertifications.map((c) => `<li>${escapeHtml(c)}</li>`).join('')}
                </ul>
                <p><a href="/sertifikat">Lihat arsip lengkap 8 sertifikat terverifikasi ↗</a></p>
                ` : ''}
                ${area.relatedArticles && area.relatedArticles.length > 0 ? `
                <h3>Artikel Teknis Terkait</h3>
                <ul>
                  ${area.relatedArticles.map((art) => `<li><a href="${art.to}">${escapeHtml(art.title)}</a></li>`).join('')}
                </ul>
                ` : ''}
                <p><a href="/kontak">Diskusikan topik ini bersama Reski Setiawan ↗</a></p>
              </section>
            </article>
          </div>
        </main>
      `,
    })
  }

  // 13. KONTAK (/kontak)
  const contactSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Kontak Resmi Reski Setiawan',
    description: 'Hubungi saya, Reski Setiawan, melalui email resmi dan media sosial untuk diskusi proyek, konsultasi pembuatan website, atau kolaborasi digital.',
    url: `${SITE_URL}/kontak`,
    mainEntity: {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: siteConfig.name,
      email: siteConfig.contacts.email,
      sameAs: getVerifiedSameAs(),
    },
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Beranda', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Kontak', item: `${SITE_URL}/kontak` },
      ],
    },
  }

  writeRoute('/kontak', {
    title: 'Kontak Resmi – Reski Setiawan',
    description: 'Hubungi saya, Reski Setiawan, melalui email resmi dan media sosial untuk diskusi proyek, konsultasi pembuatan website, atau kolaborasi digital.',
    path: '/kontak',
    schema: contactSchema,
    contentHtml: `
      <main class="detail-page-wrap">
        <div class="container">
          <header class="detail-header-block">
            <h1 class="detail-title">Kontak & Jalur Komunikasi Resmi</h1>
            <p class="detail-lead">Saya terbuka untuk diskusi proyek web, konsultasi pembuatan website, dan kolaborasi teknologi.</p>
          </header>
          <article class="detail-main-col">
            <section>
              <h2>Kanal Komunikasi Terverifikasi</h2>
              <ul>
                <li><strong>Email Utama:</strong> <a href="mailto:${siteConfig.contacts.email}">${siteConfig.contacts.email}</a> — kanal utama untuk diskusi proyek, tawaran kolaborasi, atau pertanyaan teknis.</li>
                ${siteConfig.contacts.github ? `<li><strong>GitHub:</strong> <a href="${siteConfig.contacts.github.url}">${escapeHtml(siteConfig.contacts.github.handle)}</a> — repositori kode sumber dan proyek perangkat lunak.</li>` : ''}
                ${siteConfig.contacts.linkedin ? `<li><strong>LinkedIn Profesional:</strong> <a href="${siteConfig.contacts.linkedin.url}">${escapeHtml(siteConfig.contacts.linkedin.handle)}</a> — profil profesional dan jaringan karir rekayasa perangkat lunak.</li>` : ''}
                <li><strong>Instagram Personal:</strong> <a href="${siteConfig.contacts.instagram.url}">${escapeHtml(siteConfig.contacts.instagram.handle)}</a> — pembaruan dan komunikasi personal.</li>
                <li><strong>TikTok Utama (NEXUS Office):</strong> <a href="${siteConfig.contacts.tiktokOffice.url}">${escapeHtml(siteConfig.contacts.tiktokOffice.handle)}</a> — eksplorasi teknologi AI, coding, dan keseharian pengembang mandiri.</li>
              </ul>
              <p><strong>Lokasi:</strong> ${escapeHtml(siteConfig.location)}</p>
            </section>
            <section>
              <h2>Topik yang Dapat Didiskusikan</h2>
              <ul>
                <li>Pembuatan website bisnis, UMKM, dan portofolio (<a href="/layanan">lihat daftar layanan web</a>)</li>
                <li>Diskusi teknis seputar proyek <a href="/proyek/omnisphere">OmniSphere</a>, <a href="/proyek/lifehub-ai">LifeHub AI</a>, <a href="/proyek/aura-global">AURA GLOBAL Web Studio</a>, dan <a href="/proyek/aleksa-robot-ai">ALEKSA</a></li>
                <li>Kolaborasi pengembangan perangkat lunak dan pertukaran wawasan teknis (<a href="/profil">lihat profil lengkap</a>)</li>
              </ul>
            </section>
          </article>
        </div>
      </main>
    `,
  })

  // 14. STATIC 404 PAGE (dist/404.html)
  const notFoundHtml = buildHtmlPage(baseTemplate, {
    title: '404 – Halaman Tidak Ditemukan | Reski Setiawan',
    description: 'Halaman yang Anda tuju tidak ditemukan atau tautan telah berpindah alamat.',
    path: '/404',
    contentHtml: `
      <main class="detail-page-wrap">
        <div class="container">
          <div class="notfound-wrap">
            <h1 class="detail-title">Halaman Tidak Ditemukan</h1>
            <p class="detail-lead">Halaman yang Anda tuju tidak tersedia atau tautan telah berpindah alamat.</p>
            <p><a href="/">Kembali ke Beranda</a> · <a href="/proyek">Lihat Proyek</a></p>
          </div>
        </div>
      </main>
    `,
  })
    .replace(
      /<meta name="robots" content=".*?" \/>/i,
      '<meta name="robots" content="noindex, nofollow" />'
    )
    .replace(/\s*<link rel="canonical" href=".*?" \/>/i, '')
    .replace(/\s*<meta property="og:url" content=".*?" \/>/i, '')
    .replace(/\s*<meta name="twitter:url" content=".*?" \/>/i, '')
  fs.writeFileSync(path.join(DIST_DIR, '404.html'), notFoundHtml, 'utf-8')
  count++
  console.log('  [OK] Generated static HTML: /404 -> dist/404.html')

  function writeRoute(routePath, meta) {
    const html = buildHtmlPage(baseTemplate, meta)
    const outDir = path.join(DIST_DIR, routePath.replace(/^\//, ''))
    fs.mkdirSync(outDir, { recursive: true })
    const outFile = path.join(outDir, 'index.html')
    fs.writeFileSync(outFile, html, 'utf-8')
    count++
    console.log(`  ✓ Generated static HTML: ${routePath} -> dist/${routePath.replace(/^\//, '')}/index.html`)
  }

  console.log(`\n✅ Selesai menggenerasi ${count} halaman statis publik dengan semantic SEO & JSON-LD!`)
}

generatePages()
