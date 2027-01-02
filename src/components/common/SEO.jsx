import React, { useMemo } from 'react'
import { Helmet } from 'react-helmet-async'
import siteConfig, { isProductionDomainConfigured, getVerifiedSameAs } from '../../config/site'
import useJsonLd from '../../utils/useJsonLd'

/**
 * Komponen SEO Dinamis per Rute menggunakan react-helmet-async.
 * Mengelola <title>, meta description, Open Graph, Twitter Cards, robots,
 * canonical URL (hanya jika domain produksi aktif dan tidak noIndex), serta
 * sinkronisasi JSON-LD beranda via useJsonLd tanpa duplikasi DOM.
 */
function SEO({
  title,
  description,
  path = '',
  image,
  type = 'website',
  noIndex = false,
  isHomePage = false,
}) {
  const isProdDomain = isProductionDomainConfigured()
  const finalTitle = title || siteConfig.title
  const finalDesc = description || siteConfig.description
  const activeImage = image || siteConfig.ogImage

  // Hitung absolute URL hanya jika domain produksi terkonfigurasi sah
  const canonicalUrl = isProdDomain ? `${siteConfig.siteUrl}${path}` : null
  const absoluteImageUrl = isProdDomain && activeImage.startsWith('/')
    ? `${siteConfig.siteUrl}${activeImage}`
    : activeImage

  // JSON-LD terstruktur lengkap khusus halaman beranda
  const homeStructuredData = useMemo(() => {
    if (!isHomePage) return null

    const verifiedSameAs = getVerifiedSameAs()

    const personSchema = {
      '@type': 'Person',
      '@id': `${siteConfig.siteUrl}/#person`,
      name: siteConfig.name,
      jobTitle: siteConfig.role,
      url: siteConfig.siteUrl,
      image: `${siteConfig.siteUrl}/images/og-image.png`,
      email: siteConfig.contacts.email,
      description:
        'Reski Setiawan adalah Software Developer dan Web Developer dari Majalengka, Jawa Barat yang membangun aplikasi Android OmniSphere (Flutter & Rust Audio DSP), AURA GLOBAL Web Studio, LifeHub AI, dan robot asisten suara AI ALEKSA (ESP32-S3 dengan modifikasi board ILI9341 & RadioPlayer di atas XiaoZhi). Siswa SMKN 1 Talaga — Rekayasa Perangkat Lunak.',
      disambiguatingDescription:
        'Software Developer and Web Developer from Majalengka, West Java, Indonesia (SMKN 1 Talaga — Rekayasa Perangkat Lunak). Creator of OmniSphere, AURA GLOBAL Web Studio, LifeHub AI, NEXUS AI OFFICE, and ALEKSA AI voice robot.',
      subjectOf: [
        {
          '@type': 'Article',
          headline: 'Siapa Reski Setiawan? Filosofi Kerja, Motivasi, dan Perjalanan Rekayasa Perangkat Lunak',
          url: `${siteConfig.siteUrl}/blog/siapa-reski-setiawan-profil-software-engineer-web-developer`,
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': `${siteConfig.siteUrl}/blog/siapa-reski-setiawan-profil-software-engineer-web-developer`,
          },
          image: `${siteConfig.siteUrl}/images/articles/developer-workspace-reski.webp`,
          author: { '@id': `${siteConfig.siteUrl}/#person` },
          publisher: { '@id': `${siteConfig.siteUrl}/#person` },
          datePublished: '2026-10-20',
        },
        {
          '@type': 'Article',
          headline: 'FAQ Reski Setiawan: Pertanyaan Umum Seputar Keahlian, Status, dan Proyek',
          url: `${siteConfig.siteUrl}/blog/faq-reski-setiawan-pendidikan-proyek-keahlian`,
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': `${siteConfig.siteUrl}/blog/faq-reski-setiawan-pendidikan-proyek-keahlian`,
          },
          image: `${siteConfig.siteUrl}/images/articles/developer-faq-notes.webp`,
          author: { '@id': `${siteConfig.siteUrl}/#person` },
          publisher: { '@id': `${siteConfig.siteUrl}/#person` },
          datePublished: '2026-10-20',
        },
        {
          '@type': 'Article',
          headline: 'Catatan Siswa RPL SMKN 1 Talaga: Memadukan Kurikulum Kejuruan dan Eksplorasi Coding Mandiri',
          url: `${siteConfig.siteUrl}/blog/profil-reski-setiawan-siswa-smkn-1-talaga-pplg-solo-developer`,
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': `${siteConfig.siteUrl}/blog/profil-reski-setiawan-siswa-smkn-1-talaga-pplg-solo-developer`,
          },
          image: `${siteConfig.siteUrl}/images/articles/rpl-coding-practice.webp`,
          author: { '@id': `${siteConfig.siteUrl}/#person` },
          publisher: { '@id': `${siteConfig.siteUrl}/#person` },
          datePublished: '2026-10-15',
        },
      ],
      affiliation: {
        '@type': 'EducationalOrganization',
        name: 'SMKN 1 Talaga',
        department: 'Rekayasa Perangkat Lunak',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Talaga',
          addressRegion: 'Jawa Barat',
          addressCountry: 'ID',
        },
      },
      creator: [
        {
          '@type': 'SoftwareApplication',
          name: 'OmniSphere',
          applicationCategory: 'MultimediaApplication',
          operatingSystem: 'Android',
          url: `${siteConfig.siteUrl}/proyek/omnisphere`,
          image: `${siteConfig.siteUrl}/images/og/omnisphere-og.png`,
          description:
            'Aplikasi pemutar musik Android buatan sendiri berbasis Flutter, Android Media3/Kotlin, dan mesin audio Rust DSP (JNI) dengan lirik sinkron, Liquid Glass, dan Studio Poster Musik.',
        },
        {
          '@type': 'WebApplication',
          name: 'AURA GLOBAL Web Studio',
          url: `${siteConfig.siteUrl}/proyek/aura-global`,
          image: `${siteConfig.siteUrl}/images/projects/aura-global.webp`,
          description:
            'Platform web studio modern untuk layanan pembuatan website bisnis, UMKM, dan profil profesional.',
        },
        {
          '@type': 'SoftwareApplication',
          name: 'LifeHub AI',
          applicationCategory: 'ProductivityApplication',
          operatingSystem: 'Web, Progressive Web App',
          url: 'https://lifehub-ai.my.id/',
          image: `${siteConfig.siteUrl}/images/projects/lifehub-ai.webp`,
          description: 'Platform personal workspace produktivitas harian terintegrasi Supabase dan PWA.',
        },
        {
          '@type': 'CreativeWork',
          name: 'NEXUS AI OFFICE',
          alternateName: 'NEXUS Kantor AI',
          url: `${siteConfig.siteUrl}/proyek/nexus-ai-office`,
          image: `${siteConfig.siteUrl}/images/projects/nexus-ai-office.webp`,
          description: 'Eksplorasi konsep arsitektur sistem ruang kerja bersama kolaborasi multi-agent AI.',
        },
        {
          '@type': 'CreativeWork',
          name: 'ALEKSA, Robot Asisten Suara AI',
          url: `${siteConfig.siteUrl}/proyek/aleksa-robot-ai`,
          image: `${siteConfig.siteUrl}/images/og/aleksa-og.png`,
          description:
            'Robot asisten suara AI berbasis ESP32-S3-N16R8 dengan driver layar ILI9341 kustom, perbaikan I2S MAX98357A, dan pemutar radio MP3 PSRAM di atas basis XiaoZhi v2.6.0.',
        },
      ],
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Majalengka',
        addressRegion: 'Jawa Barat',
        addressCountry: 'ID',
      },
      sameAs: verifiedSameAs,
      hasCredential: [
        {
          '@type': 'EducationalOccupationalCredential',
          name: 'Belajar Dasar AI',
          credentialCategory: 'certificate',
          url: `${siteConfig.siteUrl}/sertifikat`,
          image: `${siteConfig.siteUrl}/images/sertifikat/sertifikat-dicoding-belajar-dasar-ai-reski-setiawan.webp`,
          recognizedBy: { '@type': 'Organization', name: 'Dicoding Indonesia' },
        },
        {
          '@type': 'EducationalOccupationalCredential',
          name: 'NSE 3 Certified in Cybersecurity',
          credentialCategory: 'certificate',
          url: `${siteConfig.siteUrl}/sertifikat`,
          image: `${siteConfig.siteUrl}/images/sertifikat/sertifikat-fortinet-nse-3-cybersecurity-reski-setiawan.webp`,
          recognizedBy: { '@type': 'Organization', name: 'Fortinet Training Institute' },
        },
        {
          '@type': 'EducationalOccupationalCredential',
          name: 'FortiGate 7.6 Operator Self-Paced',
          credentialCategory: 'certificate',
          url: `${siteConfig.siteUrl}/sertifikat`,
          image: `${siteConfig.siteUrl}/images/sertifikat/sertifikat-fortinet-fortigate-7-6-operator-reski-setiawan.webp`,
          recognizedBy: { '@type': 'Organization', name: 'Fortinet Training Institute' },
        },
        {
          '@type': 'EducationalOccupationalCredential',
          name: 'The Fundamentals of Digital Marketing',
          credentialCategory: 'certificate',
          url: `${siteConfig.siteUrl}/sertifikat`,
          image: `${siteConfig.siteUrl}/images/sertifikat/sertifikat-google-coursera-digital-marketing-reski-setiawan.webp`,
          recognizedBy: { '@type': 'Organization', name: 'Google & Coursera' },
        },
        {
          '@type': 'EducationalOccupationalCredential',
          name: 'Introduction to Cybersecurity',
          credentialCategory: 'certificate',
          url: `${siteConfig.siteUrl}/sertifikat`,
          image: `${siteConfig.siteUrl}/images/sertifikat/sertifikat-cisco-introduction-to-cybersecurity-reski-setiawan.webp`,
          recognizedBy: { '@type': 'Organization', name: 'Cisco Networking Academy' },
        },
        {
          '@type': 'EducationalOccupationalCredential',
          name: 'Python 3 Tutorial Course',
          credentialCategory: 'certificate',
          url: `${siteConfig.siteUrl}/sertifikat`,
          image: `${siteConfig.siteUrl}/images/sertifikat/sertifikat-sololearn-python-3-reski-setiawan.webp`,
          recognizedBy: { '@type': 'Organization', name: 'SoloLearn' },
        },
        {
          '@type': 'EducationalOccupationalCredential',
          name: 'Responsive Web Design Certification',
          credentialCategory: 'certificate',
          url: `${siteConfig.siteUrl}/sertifikat`,
          image: `${siteConfig.siteUrl}/images/sertifikat/sertifikat-freecodecamp-responsive-web-design-reski-setiawan.webp`,
          recognizedBy: { '@type': 'Organization', name: 'freeCodeCamp' },
        },
        {
          '@type': 'EducationalOccupationalCredential',
          name: 'IBM Python for Data Science, AI & Development',
          credentialCategory: 'certificate',
          url: `${siteConfig.siteUrl}/sertifikat`,
          image: `${siteConfig.siteUrl}/images/sertifikat/sertifikat-ibm-skillsbuild-python-for-data-science-ai-reski-setiawan.webp`,
          recognizedBy: { '@type': 'Organization', name: 'IBM SkillsBuild / Coursera' },
        },
      ],
      knowsAbout: [
        { '@type': 'DefinedTerm', name: 'Software Development', sameAs: 'https://www.wikidata.org/wiki/Q8078' },
        { '@type': 'DefinedTerm', name: 'Web Development', sameAs: 'https://www.wikidata.org/wiki/Q11059' },
        { '@type': 'DefinedTerm', name: 'React', sameAs: 'https://www.wikidata.org/wiki/Q19399674' },
        { '@type': 'DefinedTerm', name: 'Artificial Intelligence', sameAs: 'https://www.wikidata.org/wiki/Q11660' },
        { '@type': 'DefinedTerm', name: 'Progressive Web App', sameAs: 'https://www.wikidata.org/wiki/Q25110830' },
        { '@type': 'DefinedTerm', name: 'Cybersecurity', sameAs: 'https://www.wikidata.org/wiki/Q3510521' },
        { '@type': 'DefinedTerm', name: 'Arduino', sameAs: 'https://www.wikidata.org/wiki/Q175957' },
        { '@type': 'DefinedTerm', name: 'Internet of Things', sameAs: 'https://www.wikidata.org/wiki/Q250462' },
        'Flutter',
        'Rekayasa Perangkat Lunak',
        'Frontend Architecture',
        'Tailwind CSS',
        'Vite',
        'JavaScript',
        'PHP',
        'Laravel',
        'Supabase',
        'Multi-Agent Systems',
        'ESP32-S3 & Xiaozhi',
      ],
    }

    const websiteSchema = {
      '@type': 'WebSite',
      '@id': `${siteConfig.siteUrl}/#website`,
      name: 'Reski Setiawan Portofolio',
      url: siteConfig.siteUrl,
      description: 'Portofolio resmi Reski Setiawan, Software Developer & Web Developer asal Majalengka, Jawa Barat.',
      inLanguage: 'id-ID',
      author: { '@id': `${siteConfig.siteUrl}/#person` },
    }

    const profilePageSchema = {
      '@type': 'ProfilePage',
      '@id': `${siteConfig.siteUrl}/#profilepage`,
      url: siteConfig.siteUrl,
      name: siteConfig.title,
      isPartOf: { '@id': `${siteConfig.siteUrl}/#website` },
      mainEntity: { '@id': `${siteConfig.siteUrl}/#person` },
    }

    const professionalServiceSchema = {
      '@type': 'ProfessionalService',
      '@id': `${siteConfig.siteUrl}/#service`,
      name: 'Reski Setiawan – Web Development & Software Development',
      url: siteConfig.siteUrl,
      provider: { '@id': `${siteConfig.siteUrl}/#person` },
      areaServed: 'Indonesia',
      description:
        'Layanan rekayasa web modern, pembuatan website berkinerja tinggi, Progressive Web Apps (PWA), integrasi AI, dan solusi digital terstruktur.',
      serviceType: [
        'Pengembangan Website Modern & Responsif',
        'Arsitektur Frontend React & PWA',
        'Optimasi SEO Teknis & Metadata Semantik',
        'Integrasi AI & Eksperimen Perangkat Keras',
      ],
    }

    const faqPageSchema = {
      '@type': 'FAQPage',
      '@id': `${siteConfig.siteUrl}/#faq`,
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Siapa itu Reski Setiawan?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Reski Setiawan adalah Software Developer dan Web Developer dari Majalengka, Jawa Barat (Siswa SMKN 1 Talaga — Rekayasa Perangkat Lunak). Fokus kerjanya mencakup pengembangan web, aplikasi Android dengan Flutter dan Rust DSP, perangkat keras ESP32-S3, serta dasar keamanan siber.',
          },
        },
        {
          '@type': 'Question',
          name: 'Proyek dan karya apa saja yang telah dibangun oleh Reski Setiawan?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Karya yang dikembangkan meliputi aplikasi pemutar musik Android OmniSphere (Flutter, Kotlin/Media3, dan Rust Audio DSP), AURA GLOBAL Web Studio (https://auraglobal.my.id/), ruang kerja produktivitas LifeHub AI (https://lifehub-ai.my.id/), eksplorasi sistem multi-agent NEXUS AI OFFICE, serta robot asisten suara AI ALEKSA berbasis ESP32-S3 dengan modifikasi board ILI9341 dan RadioPlayer di atas basis XiaoZhi.',
          },
        },
        {
          '@type': 'Question',
          name: 'Sertifikasi industri apa saja yang dimiliki oleh Reski Setiawan?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Reski Setiawan memegang 8 sertifikasi terverifikasi dari Fortinet (NSE 3 Cybersecurity & FortiGate 7.6 Operator), Cisco Networking Academy (Introduction to Cybersecurity), Dicoding Indonesia (Belajar Dasar AI), Google & Coursera (Digital Marketing), SoloLearn (Python 3), IBM SkillsBuild (Python for Data Science & AI), dan freeCodeCamp (Responsive Web Design).',
          },
        },
        {
          '@type': 'Question',
          name: 'Bagaimana cara menghubungi atau bekerja sama dengan Reski Setiawan?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Anda dapat menghubungi Reski Setiawan melalui email resmi reskisetiawan301210@gmail.com, GitHub (@reskisetiawan301210-ai), LinkedIn, Instagram @qariol, TikTok @nexus_office3, atau melalui halaman kontak resmi di https://reskisetiawan-dev.my.id/kontak.',
          },
        },
      ],
    }

    return {
      '@context': 'https://schema.org',
      '@graph': [
        personSchema,
        websiteSchema,
        profilePageSchema,
        professionalServiceSchema,
        faqPageSchema,
      ],
    }
  }, [isHomePage])

  useJsonLd(homeStructuredData)

  return (
    <Helmet>
      {/* Primary HTML Meta Tags */}
      <title>{finalTitle}</title>
      <meta name="title" content={finalTitle} />
      <meta name="description" content={finalDesc} />
      <meta name="author" content={siteConfig.name} />

      {/* Robots Directive */}
      {noIndex ? (
        <meta name="robots" content="noindex, nofollow" />
      ) : (
        <meta
          name="robots"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />
      )}

      {/* Canonical URL: HANYA dirender jika domain produksi sah terpasang dan halaman boleh diindeks */}
      {!noIndex && isProdDomain && canonicalUrl && (
        <link rel="canonical" href={canonicalUrl} />
      )}

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={finalTitle} />
      <meta property="og:description" content={finalDesc} />
      <meta property="og:site_name" content="Reski Setiawan Portofolio" />
      <meta property="og:locale" content="id_ID" />
      {!noIndex && canonicalUrl && <meta property="og:url" content={canonicalUrl} />}
      {absoluteImageUrl && <meta property="og:image" content={absoluteImageUrl} />}
      {absoluteImageUrl && <meta property="og:image:width" content="1200" />}
      {absoluteImageUrl && <meta property="og:image:height" content="630" />}
      {absoluteImageUrl && <meta property="og:image:alt" content={finalTitle} />}

      {/* Twitter Cards */}
      <meta name="twitter:card" content="summary_large_image" />
      {!noIndex && canonicalUrl && <meta name="twitter:url" content={canonicalUrl} />}
      <meta name="twitter:title" content={finalTitle} />
      <meta name="twitter:description" content={finalDesc} />
      {absoluteImageUrl && <meta name="twitter:image" content={absoluteImageUrl} />}
    </Helmet>
  )
}

export default SEO
