import React from 'react'
import { useParams, Link } from 'react-router-dom'
import SEO from '../components/common/SEO'
import SectionHeader from '../components/common/SectionHeader'
import BrowserPreviewFrame from '../components/ui/BrowserPreviewFrame'
import Reveal from '../components/common/Reveal'
import OmniSphereDownloadSection from '../components/projects/OmniSphereDownloadSection'
import { useLanguage } from '../context/LanguageContext'
import { projectsData } from '../data/portfolioData'
import omnisphereConfig from '../config/omnisphereConfig'
import siteConfig from '../config/site'
import useJsonLd from '../utils/useJsonLd'
import './DetailPages.css'

function ProjectDetailPage() {
  const { slug } = useParams()
  const { lang, t } = useLanguage()
  const isEn = lang === 'EN'

  const currentIndex = projectsData.findIndex((p) => p.slug === slug)
  const project = projectsData[currentIndex]

  const schemaType = project
    ? project.schemaType || (project.isConcept ? 'CreativeWork' : 'SoftwareApplication')
    : 'CreativeWork'
  const ogPreviewImage = project ? project.ogImage || project.image || '/images/og-image.png' : '/images/og-image.png'

  const projectSchema = project
    ? {
        '@context': 'https://schema.org',
        '@type': schemaType,
        name: project.title,
        description: project.oneLiner,
        url: `${siteConfig.siteUrl}/proyek/${project.slug}`,
        image: {
          '@type': 'ImageObject',
          url: `${siteConfig.siteUrl}${ogPreviewImage}`,
          contentUrl: `${siteConfig.siteUrl}${ogPreviewImage}`,
          caption: `${project.title} – Dokumentasi Proyek Reski Setiawan`,
          creditText: siteConfig.name,
          creator: { '@id': `${siteConfig.siteUrl}/#person` },
        },
        author: {
          '@type': 'Person',
          '@id': `${siteConfig.siteUrl}/#person`,
          name: siteConfig.name,
          jobTitle: siteConfig.role,
          url: siteConfig.siteUrl,
        },
        creator: {
          '@type': 'Person',
          '@id': `${siteConfig.siteUrl}/#person`,
          name: siteConfig.name,
        },
        ...(schemaType === 'SoftwareApplication' && {
          applicationCategory: project.applicationCategory || 'MultimediaApplication',
          operatingSystem: project.operatingSystem || 'Android',
        }),
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Beranda', item: siteConfig.siteUrl },
            { '@type': 'ListItem', position: 2, name: 'Karya', item: `${siteConfig.siteUrl}/proyek` },
            {
              '@type': 'ListItem',
              position: 3,
              name: project.title,
              item: `${siteConfig.siteUrl}/proyek/${project.slug}`,
            },
          ],
        },
      }
    : null

  useJsonLd(projectSchema)

  if (!project) {
    return (
      <main className="detail-page-wrap page-enter">
        <SEO
          title="404 – Proyek Tidak Ditemukan | Reski Setiawan"
          description="Karya yang Anda tuju tidak ditemukan dalam daftar proyek terverifikasi."
          noIndex={true}
        />
        <div className="container">
          <div className="notfound-wrap">
            <h1 className="detail-title">
              {isEn ? 'Project Not Found' : 'Karya Tidak Ditemukan'}
            </h1>
            <p className="detail-lead" style={{ marginBottom: '2rem' }}>
              {isEn
                ? 'Sorry, the project you requested could not be found in the verified projects catalog.'
                : 'Maaf, proyek yang Anda tuju tidak ditemukan dalam daftar karya terverifikasi.'}
            </p>
            <Link to="/proyek" className="back-btn">
              ← {t('projects_back_catalog')}
            </Link>
          </div>
        </div>
      </main>
    )
  }

  const title = isEn && project.titleEn ? project.titleEn : project.title
  const oneLiner = isEn && project.oneLinerEn ? project.oneLinerEn : project.oneLiner
  const summary = isEn && project.summaryEn ? project.summaryEn : project.summary
  const provenRole = isEn && project.provenRoleEn ? project.provenRoleEn : project.provenRole
  const category = isEn && project.categoryEn ? project.categoryEn : project.category
  const status = isEn && project.statusEn ? project.statusEn : project.status
  const alt = isEn && project.imageAltEn ? project.imageAltEn : project.imageAlt
  const features = isEn && project.featuresEn ? project.featuresEn : project.features || []
  const otherProjects = projectsData.filter((p) => p.slug !== project.slug)

  const seoTitle =
    project.slug === 'omnisphere'
      ? 'OmniSphere – Pemutar Musik Android | Reski Setiawan'
      : project.slug === 'aleksa-robot-ai'
        ? 'ALEKSA, Robot Asisten Suara AI | Reski Setiawan'
        : `${project.title} | Reski Setiawan`

  const accentPillClass =
    project.slug === 'omnisphere' || project.slug === 'lifehub-ai'
      ? 'pill-accent-blue'
      : project.slug === 'aura-global'
        ? 'pill-accent-emerald'
        : project.slug === 'aleksa-robot-ai'
          ? 'pill-accent-orange'
          : 'pill-accent-purple'

  const demoVideoUrl = (omnisphereConfig.demoVideoUrl || '').trim()
  const isYoutubeDemo =
    demoVideoUrl.includes('youtube.com') || demoVideoUrl.includes('youtu.be')

  return (
    <main
      className="detail-page-wrap page-enter"
      style={{
        minHeight: '80vh',
        paddingTop: 'calc(var(--nav-height, 80px) + 2rem)',
        paddingBottom: '6rem',
      }}
    >
      <SEO
        title={seoTitle}
        description={project.oneLiner}
        path={`/proyek/${project.slug}`}
        image={ogPreviewImage}
      />

      <div className="container">
        {/* Navigation Bar */}
        <div className="detail-nav-bar">
          <Link to="/proyek" className="back-btn" aria-label={t('projects_back_catalog')}>
            <span aria-hidden="true">←</span>
            <span>{t('projects_back_catalog')}</span>
          </Link>
          <div className="detail-status-pill">
            <span className="status-dot status-dot-pulse"></span>
            <span
              className={project.isConcept ? 'pill-accent-purple' : 'pill-accent-emerald'}
              style={{ padding: '0.15rem 0.6rem', borderRadius: '9999px', fontWeight: 700 }}
            >
              {status}
            </span>
          </div>
        </div>

        {/* Section Header */}
        <Reveal effect="fade-up" delay={0}>
          <SectionHeader
            title={isEn ? 'PROJECT DOCUMENTATION' : 'DOKUMENTASI KARYA'}
            watermark={isEn ? 'PROJECT' : 'PROYEK'}
            meta={isEn ? `Specification #${project.tag}` : `Spesifikasi & Rekayasa #${project.tag}`}
          />
        </Reveal>

        {/* Header Block */}
        <header className="detail-header-block">
          <div className="reading-accent-bar" />
          <Reveal effect="fade-up" delay={80}>
            <div className="detail-badges-row">
              {project.isFeaturedHero && (
                <span className="featured-inline-badge">{t('projects_featured_badge')}</span>
              )}
              <span className="detail-pill-tag">
                / {isEn ? 'PROJECT' : 'KARYA'} #{project.tag}
              </span>
              <span className={`detail-pill-status ${accentPillClass}`}>
                {category} ·{' '}
                {project.isConcept
                  ? isEn
                    ? 'CONCEPT EXPLORATION'
                    : 'EKSPLORASI KONSEPTUAL'
                  : 'REAL PROJECT'}
              </span>
            </div>
            <div className="detail-title-row">
              <h1 className="detail-title">{title}</h1>
            </div>
            <p className="detail-lead">{oneLiner}</p>

            {/* Actions Row */}
            <div className="detail-actions-row">
              {project.hasExternalLink && project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="external-live-btn"
                >
                  <span>{t('projects_visit_live')}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              )}
              <Link to="/kontak" className="secondary-cta-btn">
                <span>{t('projects_discuss')}</span>
              </Link>
            </div>
          </Reveal>
        </header>

        {/* Main Content Grid */}
        <div className="detail-content-grid">
          {/* Main Column */}
          <article className="detail-main-col">
            {/* Visual Frame Showcase */}
            <Reveal effect="fade-up" delay={140}>
              <figure className="detail-media-preview" style={{ margin: '0 0 0.5rem 0' }}>
                <BrowserPreviewFrame
                  title={title}
                  imageSrc={project.image}
                  fallbackSrc={project.imageJpg}
                  alt={alt}
                  imgWidth={project.imageWidth || 1024}
                  imgHeight={project.imageHeight || 575}
                  isConcept={project.isConcept}
                  mediaStyle={project.mediaStyle || 'browser'}
                  loading="eager"
                  fetchPriority="high"
                  aspectRatio={project.mediaStyle === 'mobile' ? '16/11' : '16/9'}
                  minHeight={project.mediaStyle === 'mobile' ? '340px' : '280px'}
                />
                <figcaption
                  style={{
                    position: 'absolute',
                    width: '1px',
                    height: '1px',
                    padding: 0,
                    margin: '-1px',
                    overflow: 'hidden',
                    clip: 'rect(0, 0, 0, 0)',
                    whiteSpace: 'nowrap',
                    border: 0,
                  }}
                >
                  {alt}
                </figcaption>
              </figure>
            </Reveal>

            {/* ========================================================= */}
            {/* KONTEN KHUSUS: OMNISPHERE (DESKRIPSI DULU, UNDUH DI BAWAH) */}
            {/* ========================================================= */}
            {project.slug === 'omnisphere' && (
              <>
                <Reveal effect="fade-up" delay={180}>
                  <div className="detail-card">
                    <h2 className="detail-card-title">
                      <span className="pill-accent-blue" style={{ padding: '0.2rem 0.5rem', borderRadius: '6px', fontSize: '0.85rem' }}>01</span>
                      <span>{isEn ? 'Project Summary' : 'Ringkasan Proyek'}</span>
                    </h2>
                    <div className="detail-prose">
                      <p>{summary}</p>
                    </div>
                  </div>
                </Reveal>

                {features.length > 0 && (
                  <Reveal effect="fade-up" delay={220}>
                    <div className="detail-card">
                      <h2 className="detail-card-title">
                        <span className="pill-accent-blue" style={{ padding: '0.2rem 0.5rem', borderRadius: '6px', fontSize: '0.85rem' }}>02</span>
                        <span>{isEn ? 'Key Features' : 'Fitur Unggulan'}</span>
                      </h2>
                      <div className="detail-prose">
                        <ul className="detail-list">
                          {features.slice(0, 6).map((feat) => (
                            <li key={feat} className="detail-list-item">
                              <span className="detail-list-bullet">▪</span>
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </Reveal>
                )}

                {(omnisphereConfig.screenshots || []).length > 0 && (
                  <Reveal effect="fade-up" delay={260}>
                    <div className="detail-card">
                      <h2 className="detail-card-title">
                        <span className="pill-accent-blue" style={{ padding: '0.2rem 0.5rem', borderRadius: '6px', fontSize: '0.85rem' }}>03</span>
                        <span>{isEn ? 'Screenshot Gallery' : 'Galeri Tangkapan Layar'}</span>
                      </h2>
                      <div className="omni-gallery-grid">
                        {omnisphereConfig.screenshots.map((shot) => (
                          <figure key={shot.id} className="omni-gallery-figure">
                            <div className="omni-gallery-frame">
                              <picture>
                                {shot.src.endsWith('.webp') && (
                                  <source srcSet={shot.src} type="image/webp" />
                                )}
                                <img
                                  src={shot.fallbackSrc || shot.src}
                                  alt={isEn ? shot.altEn : shot.altId}
                                  width={shot.width}
                                  height={shot.height}
                                  loading="lazy"
                                  decoding="async"
                                  className="omni-gallery-img"
                                />
                              </picture>
                            </div>
                            <figcaption className="omni-gallery-caption">
                              {isEn ? shot.captionEn : shot.captionId}
                            </figcaption>
                          </figure>
                        ))}
                      </div>
                    </div>
                  </Reveal>
                )}

                <Reveal effect="fade-up" delay={300}>
                  <div className="detail-card">
                    <h2 className="detail-card-title">
                      <span className="pill-accent-blue" style={{ padding: '0.2rem 0.5rem', borderRadius: '6px', fontSize: '0.85rem' }}>04</span>
                      <span>{isEn ? 'Demo Video' : 'Video Demo'}</span>
                    </h2>
                    {demoVideoUrl ? (
                      isYoutubeDemo ? (
                        <div className="omni-video-embed">
                          <iframe
                            src={demoVideoUrl}
                            title="OmniSphere Demo Video"
                            loading="lazy"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          />
                        </div>
                      ) : (
                        <video
                          className="omni-video-native"
                          controls
                          preload="metadata"
                          playsInline
                        >
                          <source src={demoVideoUrl} type="video/mp4" />
                        </video>
                      )
                    ) : (
                      <div className="omni-video-coming-soon" role="status">
                        <span className="omni-coming-badge">{t('projects_coming_soon')}</span>
                        <p>
                          {isEn
                            ? 'An interactive screen-recorded demo video of OmniSphere on Android is coming soon.'
                            : 'Video demo rekaman layar langsung OmniSphere di perangkat Android akan segera hadir.'}
                        </p>
                      </div>
                    )}
                  </div>
                </Reveal>

                <Reveal effect="fade-up" delay={340}>
                  <div className="detail-card">
                    <h2 className="detail-card-title">
                      <span className="pill-accent-blue" style={{ padding: '0.2rem 0.5rem', borderRadius: '6px', fontSize: '0.85rem' }}>05</span>
                      <span>{isEn ? 'Technology & My Role' : 'Teknologi & Peran Saya'}</span>
                    </h2>
                    <div className="detail-prose">
                      {provenRole && <p>{provenRole}</p>}
                      <div className="tech-pills-wrap" style={{ marginTop: '1rem' }}>
                        {(project.techList || []).map((techItem) => (
                          <span key={techItem} className="tech-pill">
                            {techItem}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </Reveal>

                {/* BAGIAN UNDUH — DI BAWAH DESKRIPSI PROYEK */}
                <Reveal effect="fade-up" delay={380}>
                  <OmniSphereDownloadSection />
                </Reveal>
              </>
            )}

            {/* ========================================================= */}
            {/* KONTEN KHUSUS: ALEKSA, ROBOT ASISTEN SUARA AI */}
            {/* Hanya menampilkan fakta yang diberikan; bagian tanpa data disembunyikan */}
            {/* ========================================================= */}
            {project.slug === 'aleksa-robot-ai' && (
              <>
                <Reveal effect="fade-up" delay={200}>
                  <div className="detail-card">
                    <h2 className="detail-card-title">
                      <span className="pill-accent-orange" style={{ padding: '0.2rem 0.5rem', borderRadius: '6px', fontSize: '0.85rem' }}>01</span>
                      <span>{isEn ? 'Project Summary' : 'Ringkasan Proyek'}</span>
                    </h2>
                    <div className="detail-prose">
                      <p>{summary}</p>
                    </div>
                  </div>
                </Reveal>

                <Reveal effect="fade-up" delay={260}>
                  <div className="detail-card">
                    <h2 className="detail-card-title">
                      <span className="pill-accent-orange" style={{ padding: '0.2rem 0.5rem', borderRadius: '6px', fontSize: '0.85rem' }}>02</span>
                      <span>{isEn ? 'Hardware & Platform' : 'Perangkat Keras & Platform'}</span>
                    </h2>
                    <div className="detail-prose">
                      <ul className="detail-list">
                        <li className="detail-list-item">
                          <span className="detail-list-bullet">▪</span>
                          <span>
                            <strong>ESP32-S3:</strong>{' '}
                            {isEn
                              ? 'Core microcontroller powering the ALEKSA AI voice assistant robot.'
                              : 'Mikrokontroler inti yang menjadi basis robot asisten suara AI ALEKSA.'}
                          </span>
                        </li>
                        <li className="detail-list-item">
                          <span className="detail-list-bullet">▪</span>
                          <span>
                            <strong>Xiaozhi:</strong>{' '}
                            {isEn
                              ? 'AI voice assistant platform running on the device.'
                              : 'Platform asisten suara AI yang dijalankan pada perangkat ALEKSA.'}
                          </span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </Reveal>
              </>
            )}

            {/* ========================================================= */}
            {/* KONTEN KHUSUS: AURA GLOBAL WEB STUDIO */}
            {/* ========================================================= */}
            {project.slug === 'aura-global' && (
              <>
                <Reveal effect="fade-up" delay={200}>
                  <div className="detail-card">
                    <h2 className="detail-card-title">
                      <span className="pill-accent-emerald" style={{ padding: '0.2rem 0.5rem', borderRadius: '6px', fontSize: '0.85rem' }}>01</span>
                      <span>{isEn ? 'Studio Background & Goal' : 'Latar Belakang & Gagasan Studio'}</span>
                    </h2>
                    <div className="detail-prose">
                      <p>
                        {isEn
                          ? 'Many businesses, SMEs, and professionals need a fast, responsive website that is easy to find on Google without heavy bloat or slow mobile loading.'
                          : 'Banyak pelaku usaha, UMKM, maupun profesional memerlukan kehadiran web yang cepat, responsif, dan mudah ditemukan di Google. Namun mereka sering terbentur biaya tinggi atau website yang lambat dimuat.'}
                      </p>
                      <p>
                        {isEn
                          ? 'From that practical need, I built AURA GLOBAL Web Studio: a modern web development showcase focused on fast page loads, clean typography, and technical SEO from day one.'
                          : 'Dari kebutuhan nyata itulah saya merancang AURA GLOBAL Web Studio: sebuah platform layanan pengembangan website modern yang mengedepankan kecepatan muat halaman, estetika antarmuka bersih, dan optimasi SEO teknis sejak hari pertama.'}
                      </p>
                    </div>
                  </div>
                </Reveal>

                <Reveal effect="fade-up" delay={260}>
                  <div className="detail-card">
                    <h2 className="detail-card-title">
                      <span className="pill-accent-emerald" style={{ padding: '0.2rem 0.5rem', borderRadius: '6px', fontSize: '0.85rem' }}>02</span>
                      <span>{isEn ? 'Implemented Capabilities' : 'Fitur & Kemampuan Teknis yang Diterapkan'}</span>
                    </h2>
                    <div className="detail-prose">
                      <ul className="detail-list">
                        <li className="detail-list-item">
                          <span className="detail-list-bullet">▪</span>
                          <span>
                            <strong>{isEn ? 'High Performance (PageSpeed 95+):' : 'Performa Tinggi (PageSpeed 95+):'}</strong>{' '}
                            {isEn
                              ? 'Built with Vite and modern WebP assets for fast mobile loading.'
                              : 'Menggunakan Vite dan gambar format WebP modern untuk waktu muat instan di perangkat seluler.'}
                          </span>
                        </li>
                        <li className="detail-list-item">
                          <span className="detail-list-bullet">▪</span>
                          <span>
                            <strong>{isEn ? 'Adaptive Responsive Layout:' : 'Desain Responsif Adaptif:'}</strong>{' '}
                            {isEn
                              ? 'Clean experience across smartphones, tablets, and desktop screens.'
                              : 'Antarmuka yang mulus diakses di smartphone, tablet, maupun layar desktop besar.'}
                          </span>
                        </li>
                        <li className="detail-list-item">
                          <span className="detail-list-bullet">▪</span>
                          <span>
                            <strong>{isEn ? 'Technical SEO & Schema Metadata:' : 'Fondasi SEO & Schema Metadata:'}</strong>{' '}
                            {isEn
                              ? 'Integrated Schema.org and Open Graph metadata for clean indexing.'
                              : 'Integrasi schema.org dan Open Graph agar siap diindeks mesin pencari secara optimal.'}
                          </span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </Reveal>

                <Reveal effect="fade-up" delay={320}>
                  <div className="detail-card">
                    <h2 className="detail-card-title">
                      <span className="pill-accent-emerald" style={{ padding: '0.2rem 0.5rem', borderRadius: '6px', fontSize: '0.85rem' }}>03</span>
                      <span>{isEn ? 'Tech Stack' : 'Tech Stack yang Digunakan'}</span>
                    </h2>
                    <div className="detail-prose">
                      <ul className="detail-list">
                        <li className="detail-list-item">
                          <span className="detail-list-bullet">✦</span>
                          <span><strong>Frontend:</strong> React, Tailwind CSS, Vite.</span>
                        </li>
                        <li className="detail-list-item">
                          <span className="detail-list-bullet">✦</span>
                          <span><strong>Hosting:</strong> Cloudflare Pages / Vercel Edge Network.</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </Reveal>
              </>
            )}

            {/* ========================================================= */}
            {/* KONTEN KHUSUS: LIFEHUB AI WORKSPACE */}
            {/* ========================================================= */}
            {project.slug === 'lifehub-ai' && (
              <>
                <Reveal effect="fade-up" delay={200}>
                  <div className="detail-card">
                    <h2 className="detail-card-title">
                      <span className="pill-accent-blue" style={{ padding: '0.2rem 0.5rem', borderRadius: '6px', fontSize: '0.85rem' }}>01</span>
                      <span>{isEn ? 'Background & Core Problem' : 'Latar Belakang & Kebutuhan yang Menjadi Dasar'}</span>
                    </h2>
                    <div className="detail-prose">
                      <p>
                        {isEn
                          ? 'As a student and developer, switching across separate apps for quick notes, task lists, and personal expenses creates unnecessary friction—especially when apps require mandatory sign-up before writing a single note.'
                          : 'Sebagai seorang pelajar dan developer, saya sering berpindah-pindah antara berbagai aplikasi terpisah untuk mencatat ide kilat, mengatur jadwal tugas sekolah, dan memantau pengeluaran pribadi. Kebanyakan aplikasi produktivitas terasa berat atau mewajibkan pendaftaran panjang sebelum digunakan.'}
                      </p>
                      <p>
                        {isEn
                          ? 'LifeHub AI unifies daily personal productivity into one lightweight web workspace with instant access.'
                          : 'Dari masalah nyata itulah saya membangun LifeHub AI: sebuah ruang kerja digital personal yang ringan, instan dibuka, dan menyatukan seluruh esensi produktivitas harian dalam satu antarmuka yang bersih.'}
                      </p>
                      <div className="detail-callout callout-blue">
                        <p>
                          <strong>{isEn ? 'Main Goal:' : 'Tujuan Utama:'}</strong>{' '}
                          {isEn
                            ? 'Remove friction—open the app and start working immediately.'
                            : 'Mengurangi friksi mencatat. Pengguna cukup membuka halaman dan langsung dapat bekerja tanpa hambatan.'}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>

                <Reveal effect="fade-up" delay={260}>
                  <div className="detail-card">
                    <h2 className="detail-card-title">
                      <span className="pill-accent-blue" style={{ padding: '0.2rem 0.5rem', borderRadius: '6px', fontSize: '0.85rem' }}>02</span>
                      <span>{isEn ? 'Available Features' : 'Konsep & Fungsi yang Tersedia'}</span>
                    </h2>
                    <div className="detail-prose">
                      <ul className="detail-list">
                        <li className="detail-list-item">
                          <span className="detail-list-bullet">▪</span>
                          <span>
                            <strong>{isEn ? 'Instant Guest Mode:' : 'Mode Tamu (Guest Mode) Instan:'}</strong>{' '}
                            {isEn
                              ? 'Manage tasks and notes locally without mandatory login.'
                              : 'Pengguna dapat langsung menggunakan manajemen tugas dan catatan secara lokal tanpa wajib login terlebih dahulu.'}
                          </span>
                        </li>
                        <li className="detail-list-item">
                          <span className="detail-list-bullet">▪</span>
                          <span>
                            <strong>{isEn ? 'Supabase Cloud Sync:' : 'Sinkronisasi Cloud dengan Supabase:'}</strong>{' '}
                            {isEn
                              ? 'Optional authentication and PostgreSQL persistence across devices.'
                              : 'Autentikasi terkelola dan penyimpanan PostgreSQL Supabase untuk sinkronisasi lintas perangkat.'}
                          </span>
                        </li>
                        <li className="detail-list-item">
                          <span className="detail-list-bullet">▪</span>
                          <span>
                            <strong>Progressive Web App (PWA):</strong>{' '}
                            {isEn
                              ? 'Installable on mobile or desktop with service worker caching.'
                              : 'Dilengkapi service worker dan web manifest standar sehingga dapat dipasang di layar beranda perangkat.'}
                          </span>
                        </li>
                        <li className="detail-list-item">
                          <span className="detail-list-bullet">▪</span>
                          <span>
                            <strong>{isEn ? 'Modular Dashboard:' : 'Dashboard Modular:'}</strong>{' '}
                            {isEn
                              ? 'Quick notes, todo lists, and daily activity tracking responsive across screen sizes.'
                              : 'Widget catatan cepat, daftar tugas, serta pelacak aktivitas harian yang responsif.'}
                          </span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </Reveal>

                <Reveal effect="fade-up" delay={320}>
                  <div className="detail-card">
                    <h2 className="detail-card-title">
                      <span className="pill-accent-blue" style={{ padding: '0.2rem 0.5rem', borderRadius: '6px', fontSize: '0.85rem' }}>03</span>
                      <span>{isEn ? 'Technology & Case Studies' : 'Arsitektur Teknologi & Studi Kasus'}</span>
                    </h2>
                    <div className="detail-prose">
                      <ul className="detail-list">
                        <li className="detail-list-item">
                          <span className="detail-list-bullet">✦</span>
                          <span><strong>Frontend:</strong> React, Vite, Tailwind CSS.</span>
                        </li>
                        <li className="detail-list-item">
                          <span className="detail-list-bullet">✦</span>
                          <span><strong>Backend &amp; Database:</strong> Supabase (PostgreSQL, Row Level Security, Authentication).</span>
                        </li>
                      </ul>
                      <div className="detail-callout callout-blue" style={{ marginTop: '1rem' }}>
                        <p>
                          <strong>{isEn ? 'Related Engineering Notes:' : 'Dokumentasi Rekayasa Terkait:'}</strong>{' '}
                          <Link to="/blog/membangun-lifehub-ai-personal-workspace-pwa" style={{ color: 'var(--accent-blue, #0284c7)', textDecoration: 'underline' }}>
                            Studi Kasus Teknis LifeHub AI
                          </Link>{' '}
                          ·{' '}
                          <Link to="/blog/cara-reski-setiawan-merancang-lifehub-ai-solo-developer" style={{ color: 'var(--accent-blue, #0284c7)', textDecoration: 'underline' }}>
                            Cara Merancang LifeHub AI sebagai Solo Developer
                          </Link>
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              </>
            )}

            {/* ========================================================= */}
            {/* KONTEN KHUSUS: NEXUS AI OFFICE */}
            {/* ========================================================= */}
            {project.slug === 'nexus-ai-office' && (
              <>
                <Reveal effect="fade-up" delay={200}>
                  <div className="detail-card">
                    <h2 className="detail-card-title">
                      <span className="pill-accent-purple" style={{ padding: '0.2rem 0.5rem', borderRadius: '6px', fontSize: '0.85rem' }}>01</span>
                      <span>{isEn ? 'Concept Motivation' : 'Gagasan yang Melatarbelakangi Konsep'}</span>
                    </h2>
                    <div className="detail-prose">
                      <p>
                        {isEn
                          ? 'Single-window AI chat works for simple Q&A, but becomes limiting for complex workflows involving research, planning, drafting, and quality checks simultaneously.'
                          : 'Mayoritas antarmuka kecerdasan buatan berpusat pada satu jendela percakapan tunggal. Pendekatan ini menjadi terbatas saat menangani alur kerja kompleks seperti riset data, perencanaan, dan pemeriksaan kualitas secara simultan.'}
                      </p>
                      <p>
                        {isEn
                          ? 'NEXUS AI OFFICE explores a virtual collaborative workspace where multiple specialized AI agents share context across structured workflow phases.'
                          : 'NEXUS AI OFFICE (NEXUS Kantor AI) berangkat dari gagasan merancang ruang kerja kolaboratif virtual di mana beberapa agen AI otonom dapat saling bertukar konteks kerja secara terkoordinasi.'}
                      </p>
                    </div>
                  </div>
                </Reveal>

                <Reveal effect="fade-up" delay={260}>
                  <div className="detail-card">
                    <h2 className="detail-card-title">
                      <span className="pill-accent-purple" style={{ padding: '0.2rem 0.5rem', borderRadius: '6px', fontSize: '0.85rem' }}>02</span>
                      <span>{isEn ? 'Shared Workspace & 20+ Feature Roadmap' : 'Ruang Kerja Bersama & Peta Jalan 20+ Fitur'}</span>
                    </h2>
                    <div className="detail-prose">
                      <ul className="detail-list">
                        <li className="detail-list-item">
                          <span className="detail-list-bullet">▪</span>
                          <span>
                            <strong>{isEn ? 'Multi-Node Orchestration:' : 'Alur Multi-Node Terkoordinasi:'}</strong>{' '}
                            {isEn
                              ? 'Splits complex work into phases handled by coordinated AI agents.'
                              : 'Tugas besar dipecah ke beberapa fase yang ditangani agen AI secara berurutan atau paralel.'}
                          </span>
                        </li>
                        <li className="detail-list-item">
                          <span className="detail-list-bullet">▪</span>
                          <span>
                            <strong>{isEn ? 'Shared State Pool:' : 'State Storage Bersama:'}</strong>{' '}
                            {isEn
                              ? 'Agents share summaries into a common context pool to avoid redundant processing.'
                              : 'Setiap agen menyimpan ringkasan hasil kerjanya ke dalam state pool bersama.'}
                          </span>
                        </li>
                        <li className="detail-list-item">
                          <span className="detail-list-bullet">▪</span>
                          <span>
                            <strong>{isEn ? '20+ Feature Roadmap:' : 'Peta Jalan 20+ Fitur:'}</strong>{' '}
                            {isEn
                              ? 'Prompt chaining, multi-document synthesis, coding assistance, and cross-agent validation.'
                              : 'Eksekusi prompt simultan, ringkasan multi-dokumen, automasi koding, dan validasi silang antar agen.'}
                          </span>
                        </li>
                      </ul>
                      <div className="detail-callout callout-purple" style={{ marginTop: '1rem' }}>
                        <p>
                          <strong>{isEn ? 'Transparency Note:' : 'Klarifikasi Transparansi:'}</strong>{' '}
                          {isEn
                            ? 'This project is an active architecture exploration in development.'
                            : 'Proyek ini merupakan eksplorasi arsitektur yang sedang dalam pengembangan aktif.'}{' '}
                          <Link to="/blog/arsitektur-nexus-ai-office-kantor-ai-multi-agent" style={{ color: 'var(--accent-purple, #7c3aed)', textDecoration: 'underline' }}>
                            {isEn ? 'Read Architecture Notes' : 'Baca Catatan Arsitektur NEXUS AI OFFICE'}
                          </Link>
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              </>
            )}
          </article>

          {/* Sidebar Metadata Column */}
          <aside className="detail-sidebar-col">
            <Reveal effect="fade-up" delay={180}>
              <div className="detail-side-card">
                <span className="side-card-label">{t('projects_status_label')}</span>
                <span className={`side-badge-status ${project.isConcept ? 'pill-accent-purple' : 'pill-accent-emerald'}`}>
                  {status}
                </span>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginTop: '0.25rem' }}>
                  {t('projects_category_label')}: <strong>{category}</strong>
                </p>
              </div>
            </Reveal>

            {(project.techList || []).length > 0 && (
              <Reveal effect="fade-up" delay={260}>
                <div className="detail-side-card">
                  <span className="side-card-label">{t('projects_tech_label')}</span>
                  <div className="tech-pills-wrap">
                    {project.techList.map((techItem) => (
                      <span key={techItem} className="tech-pill">
                        {techItem}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            )}

            {project.hasExternalLink && project.link && (
              <Reveal effect="fade-up" delay={320}>
                <div className="detail-side-card">
                  <span className="side-card-label">
                    {isEn ? 'Live Project Access' : 'Akses Proyek Langsung'}
                  </span>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    {isEn
                      ? 'Publicly accessible via web browser:'
                      : 'Situs web aktif dan dapat diakses publik melalui peramban:'}
                  </p>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="external-live-btn"
                    style={{ width: '100%', marginTop: '0.5rem' }}
                  >
                    <span>{isEn ? `Open ${title}` : `Buka ${title}`}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </Reveal>
            )}

            <Reveal effect="fade-up" delay={380}>
              <div className="detail-side-card">
                <span className="side-card-label">{t('projects_contact_label')}</span>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  {t('projects_contact_desc')}
                </p>
                <Link to="/kontak" className="secondary-cta-btn" style={{ justifyContent: 'center', marginTop: '0.5rem' }}>
                  {t('projects_contact_cta')}
                </Link>
              </div>
            </Reveal>
          </aside>
        </div>

        {/* Section /MORE WORK di Bawah (Internal Linking Antar Proyek) */}
        <div className="detail-more-works-section">
          <Reveal effect="fade-up" delay={420}>
            <SectionHeader
              title={t('projects_more_title')}
              watermark="PORTFOLIO"
              meta={t('projects_more_meta')}
            />
          </Reveal>

          <div className="detail-more-works-grid">
            {otherProjects.map((item) => {
              const itemTitle = isEn && item.titleEn ? item.titleEn : item.title
              const itemCat = isEn && item.categoryEn ? item.categoryEn : item.category
              const itemAlt = isEn && item.imageAltEn ? item.imageAltEn : item.imageAlt
              return (
                <Link
                  key={item.id}
                  to={`/proyek/${item.slug}`}
                  className="more-work-card hover-lift"
                >
                  <div className="more-work-img-box">
                    <BrowserPreviewFrame
                      title={itemTitle}
                      imageSrc={item.image}
                      fallbackSrc={item.imageJpg}
                      alt={itemAlt}
                      imgWidth={item.imageWidth || 1440}
                      imgHeight={item.imageHeight || 900}
                      isConcept={item.isConcept}
                      mediaStyle={item.mediaStyle || 'browser'}
                      loading="lazy"
                      aspectRatio="16/10"
                      minHeight="170px"
                    />
                  </div>
                  <div className="more-work-info">
                    <h4 className="more-work-title">{itemTitle}</h4>
                    <span className="more-work-cat">{itemCat} ↗</span>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>

        {/* Bottom CTA Card ke Kontak */}
        <Reveal effect="fade-up" delay={480}>
          <div className="detail-cta-block">
            <h2 className="detail-cta-title">{t('projects_cta_title')}</h2>
            <p className="detail-cta-desc">{t('projects_cta_desc')}</p>
            <Link to="/kontak" className="external-live-btn" style={{ padding: '0.85rem 2.25rem' }}>
              <span>{t('projects_cta_btn')}</span>
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </Reveal>
      </div>
    </main>
  )
}

export default ProjectDetailPage
