import React, { useState, useEffect, useCallback } from 'react'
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

  const [activeShotIndex, setActiveShotIndex] = useState(null)
  const galleryShots = omnisphereConfig.screenshots || []

  const closeLightbox = useCallback(() => setActiveShotIndex(null), [])
  const nextShot = useCallback(() => {
    setActiveShotIndex((prev) => (prev === null ? null : (prev + 1) % galleryShots.length))
  }, [galleryShots.length])
  const prevShot = useCallback(() => {
    setActiveShotIndex((prev) =>
      prev === null ? null : (prev - 1 + galleryShots.length) % galleryShots.length
    )
  }, [galleryShots.length])

  useEffect(() => {
    if (activeShotIndex === null) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox()
      else if (e.key === 'ArrowRight') nextShot()
      else if (e.key === 'ArrowLeft') prevShot()
    }
    window.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [activeShotIndex, closeLightbox, nextShot, prevShot])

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
  const architecture = isEn && project.architectureEn ? project.architectureEn : project.architecture || []
  const challenges = isEn && project.challengesEn ? project.challengesEn : project.challenges || []
  const implementationStatus =
    isEn && project.implementationStatusEn ? project.implementationStatusEn : project.implementationStatus || null
  const baseVsCustom = isEn && project.baseVsCustomEn ? project.baseVsCustomEn : project.baseVsCustom || null
  const hardwareStack = isEn && project.hardwareStackEn ? project.hardwareStackEn : project.hardwareStack || []
  const otherProjects = projectsData.filter((p) => p.slug !== project.slug)
  const activeShot = activeShotIndex !== null ? galleryShots[activeShotIndex] : null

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
              {project.slug === 'omnisphere' && (
                <a
                  href="#unduh-omnisphere"
                  className="external-live-btn"
                >
                  <span>{isEn ? 'Download APK (v1.3.1)' : 'Unduh APK (v1.3.1)'}</span>
                  <span aria-hidden="true">↓</span>
                </a>
              )}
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
            {/* KONTEN KHUSUS: OMNISPHERE (DESKRIPSI & GALERI, UNDUH DI BAWAH) */}
            {/* ========================================================= */}
            {project.slug === 'omnisphere' && (
              <>
                <Reveal effect="fade-up" delay={180}>
                  <div className="detail-card">
                    <h2 className="detail-card-title">
                      <span className="pill-accent-blue" style={{ padding: '0.2rem 0.5rem', borderRadius: '6px', fontSize: '0.85rem' }}>01</span>
                      <span>{isEn ? 'Project Overview' : 'Gambaran Umum Proyek'}</span>
                    </h2>
                    <div className="detail-prose">
                      <p>{summary}</p>
                    </div>
                  </div>
                </Reveal>

                {architecture.length > 0 && (
                  <Reveal effect="fade-up" delay={200}>
                    <div className="detail-card">
                      <h2 className="detail-card-title">
                        <span className="pill-accent-blue" style={{ padding: '0.2rem 0.5rem', borderRadius: '6px', fontSize: '0.85rem' }}>02</span>
                        <span>{isEn ? 'Technical Architecture' : 'Arsitektur & Alur Teknologi'}</span>
                      </h2>
                      <div className="detail-prose">
                        <div className="arch-layers-list">
                          {architecture.map((item) => (
                            <div key={item.layer} className="arch-layer-box">
                              <h3 className="arch-layer-title">{item.layer}</h3>
                              <p className="arch-layer-desc">{item.detail}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </Reveal>
                )}

                {features.length > 0 && (
                  <Reveal effect="fade-up" delay={220}>
                    <div className="detail-card">
                      <h2 className="detail-card-title">
                        <span className="pill-accent-blue" style={{ padding: '0.2rem 0.5rem', borderRadius: '6px', fontSize: '0.85rem' }}>03</span>
                        <span>{isEn ? 'Verified Features' : 'Fitur Utama yang Tersedia'}</span>
                      </h2>
                      <div className="detail-prose">
                        <ul className="detail-list">
                          {features.map((feat) => (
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

                {galleryShots.length > 0 && (
                  <Reveal effect="fade-up" delay={250}>
                    <div className="detail-card">
                      <h2 className="detail-card-title">
                        <span className="pill-accent-blue" style={{ padding: '0.2rem 0.5rem', borderRadius: '6px', fontSize: '0.85rem' }}>04</span>
                        <span>{isEn ? 'App Screenshot Gallery (3 Screens)' : 'Galeri Tangkapan Layar (3 Foto Asli)'}</span>
                      </h2>
                      <p className="detail-prose" style={{ marginBottom: '1.25rem' }}>
                        {isEn
                          ? 'Unedited screenshots captured directly from OmniSphere v1.3.1 on Android. Select any screen to inspect it full-size.'
                          : 'Tiga tangkapan layar asli tanpa manipulasi yang diambil langsung dari OmniSphere v1.3.1 di perangkat Android. Pilih gambar untuk memperbesar.'}
                      </p>
                      <div className="omni-gallery-grid">
                        {galleryShots.map((shot, idx) => (
                          <figure key={shot.id} className="omni-gallery-figure">
                            <button
                              type="button"
                              className="omni-gallery-trigger"
                              onClick={() => setActiveShotIndex(idx)}
                              aria-label={isEn ? `Zoom screenshot: ${shot.titleEn}` : `Perbesar tangkapan layar: ${shot.titleId}`}
                            >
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
                                    loading="eager"
                                    decoding="async"
                                    className="omni-gallery-img"
                                  />
                                </picture>
                              </div>
                              <span className="omni-gallery-zoom-hint">
                                {isEn ? 'View full size' : 'Perbesar gambar'}
                              </span>
                            </button>
                            <figcaption className="omni-gallery-caption">
                              <strong className="omni-gallery-caption-title">
                                {isEn ? shot.titleEn : shot.titleId}
                              </strong>
                              <span>{isEn ? shot.captionEn : shot.captionId}</span>
                            </figcaption>
                          </figure>
                        ))}
                      </div>
                    </div>
                  </Reveal>
                )}

                <Reveal effect="fade-up" delay={280}>
                  <div className="detail-card">
                    <h2 className="detail-card-title">
                      <span className="pill-accent-blue" style={{ padding: '0.2rem 0.5rem', borderRadius: '6px', fontSize: '0.85rem' }}>05</span>
                      <span>{isEn ? 'Demo Video' : 'Video Demonstrasi'}</span>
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
                        <figure className="omni-video-figure">
                          <div className="omni-video-stage">
                            <video
                              className="omni-video-native omni-video-portrait"
                              controls
                              preload="metadata"
                              playsInline
                              poster={omnisphereConfig.demoVideoPoster}
                              width={omnisphereConfig.demoVideoWidth || 1080}
                              height={omnisphereConfig.demoVideoHeight || 1920}
                            >
                              <source src={demoVideoUrl} type="video/mp4" />
                              {isEn
                                ? 'Your browser does not support HTML5 video playback.'
                                : 'Peramban Anda belum mendukung pemutaran video HTML5.'}
                            </video>
                          </div>
                          <figcaption className="omni-gallery-caption" style={{ marginTop: '0.85rem' }}>
                            {isEn ? omnisphereConfig.demoVideoCaptionEn : omnisphereConfig.demoVideoCaptionId}
                          </figcaption>
                        </figure>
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

                {challenges.length > 0 && (
                  <Reveal effect="fade-up" delay={300}>
                    <div className="detail-card">
                      <h2 className="detail-card-title">
                        <span className="pill-accent-blue" style={{ padding: '0.2rem 0.5rem', borderRadius: '6px', fontSize: '0.85rem' }}>06</span>
                        <span>{isEn ? 'Development Challenges & Solutions' : 'Tantangan Teknis & Penyelesaian'}</span>
                      </h2>
                      <div className="detail-prose">
                        <ul className="detail-list">
                          {challenges.map((item) => (
                            <li key={item} className="detail-list-item">
                              <span className="detail-list-bullet">▪</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </Reveal>
                )}

                {implementationStatus && (
                  <Reveal effect="fade-up" delay={320}>
                    <div className="detail-card">
                      <h2 className="detail-card-title">
                        <span className="pill-accent-blue" style={{ padding: '0.2rem 0.5rem', borderRadius: '6px', fontSize: '0.85rem' }}>07</span>
                        <span>{isEn ? 'Implementation & Testing Status' : 'Tingkat Implementasi & Pengujian'}</span>
                      </h2>
                      <div className="status-matrix-grid">
                        <div className="status-matrix-card status-done">
                          <span className="status-matrix-label">{isEn ? 'Implemented' : 'Sudah Diimplementasikan'}</span>
                          <p>{implementationStatus.implemented.join(' ')}</p>
                        </div>
                        <div className="status-matrix-card status-tested">
                          <span className="status-matrix-label">{isEn ? 'Tested' : 'Sudah Diuji'}</span>
                          <p>{implementationStatus.tested.join(' ')}</p>
                        </div>
                        <div className="status-matrix-card status-wip">
                          <span className="status-matrix-label">{isEn ? 'In Development' : 'Masih Dalam Pengembangan'}</span>
                          <p>{implementationStatus.inDevelopment.join(' ')}</p>
                        </div>
                        <div className="status-matrix-card status-pending">
                          <span className="status-matrix-label">{isEn ? 'Not Yet Fully Tested' : 'Belum Diuji Menyeluruh'}</span>
                          <p>{implementationStatus.notFullyTested.join(' ')}</p>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                )}

                <Reveal effect="fade-up" delay={340}>
                  <div className="detail-card">
                    <h2 className="detail-card-title">
                      <span className="pill-accent-blue" style={{ padding: '0.2rem 0.5rem', borderRadius: '6px', fontSize: '0.85rem' }}>08</span>
                      <span>{isEn ? 'My Contribution & Tech Stack' : 'Kontribusi Saya & Teknologi'}</span>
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
            {/* ========================================================= */}
            {project.slug === 'aleksa-robot-ai' && (
              <>
                <Reveal effect="fade-up" delay={180}>
                  <div className="detail-card">
                    <h2 className="detail-card-title">
                      <span className="pill-accent-orange" style={{ padding: '0.2rem 0.5rem', borderRadius: '6px', fontSize: '0.85rem' }}>01</span>
                      <span>{isEn ? 'Project Overview' : 'Gambaran Umum & Identitas Proyek'}</span>
                    </h2>
                    <div className="detail-prose">
                      <p>{summary}</p>
                    </div>
                  </div>
                </Reveal>

                {baseVsCustom && (
                  <Reveal effect="fade-up" delay={220}>
                    <div className="detail-card">
                      <h2 className="detail-card-title">
                        <span className="pill-accent-orange" style={{ padding: '0.2rem 0.5rem', borderRadius: '6px', fontSize: '0.85rem' }}>02</span>
                        <span>{isEn ? 'XiaoZhi Base vs ALEKSA Modifications' : 'Basis XiaoZhi vs Modifikasi ALEKSA'}</span>
                      </h2>
                      <div className="detail-prose">
                        <div className="arch-layers-list">
                          <div className="arch-layer-box">
                            <h3 className="arch-layer-title">{baseVsCustom.baseTitle}</h3>
                            <ul className="detail-list" style={{ marginTop: '0.5rem' }}>
                              {baseVsCustom.baseItems.map((item) => (
                                <li key={item} className="detail-list-item">
                                  <span className="detail-list-bullet">▪</span>
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div className="arch-layer-box arch-layer-highlight">
                            <h3 className="arch-layer-title">{baseVsCustom.customTitle}</h3>
                            <ul className="detail-list" style={{ marginTop: '0.5rem' }}>
                              {baseVsCustom.customItems.map((item) => (
                                <li key={item} className="detail-list-item">
                                  <span className="detail-list-bullet">▪</span>
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                )}

                {hardwareStack.length > 0 && (
                  <Reveal effect="fade-up" delay={260}>
                    <div className="detail-card">
                      <h2 className="detail-card-title">
                        <span className="pill-accent-orange" style={{ padding: '0.2rem 0.5rem', borderRadius: '6px', fontSize: '0.85rem' }}>03</span>
                        <span>{isEn ? 'Hardware & Firmware Stack' : 'Perangkat Keras & Arsitektur Firmware'}</span>
                      </h2>
                      <div className="detail-prose">
                        <ul className="detail-list">
                          {hardwareStack.map((item) => (
                            <li key={item} className="detail-list-item">
                              <span className="detail-list-bullet">▪</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </Reveal>
                )}

                {challenges.length > 0 && (
                  <Reveal effect="fade-up" delay={300}>
                    <div className="detail-card">
                      <h2 className="detail-card-title">
                        <span className="pill-accent-orange" style={{ padding: '0.2rem 0.5rem', borderRadius: '6px', fontSize: '0.85rem' }}>04</span>
                        <span>{isEn ? 'Hardware & Firmware Challenges' : 'Tantangan Teknis & Debugging'}</span>
                      </h2>
                      <div className="detail-prose">
                        <ul className="detail-list">
                          {challenges.map((item) => (
                            <li key={item} className="detail-list-item">
                              <span className="detail-list-bullet">▪</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </Reveal>
                )}

                <Reveal effect="fade-up" delay={340}>
                  <div className="detail-card">
                    <h2 className="detail-card-title">
                      <span className="pill-accent-orange" style={{ padding: '0.2rem 0.5rem', borderRadius: '6px', fontSize: '0.85rem' }}>05</span>
                      <span>{isEn ? 'My Contribution & Project Status' : 'Kontribusi Saya & Status Proyek'}</span>
                    </h2>
                    <div className="detail-prose">
                      {provenRole && <p style={{ marginBottom: '1.25rem' }}>{provenRole}</p>}
                      {implementationStatus && (
                        <div className="status-matrix-grid">
                          <div className="status-matrix-card status-done">
                            <span className="status-matrix-label">{isEn ? 'Implemented' : 'Sudah Diimplementasikan'}</span>
                            <p>{implementationStatus.implemented.join(' ')}</p>
                          </div>
                          <div className="status-matrix-card status-tested">
                            <span className="status-matrix-label">{isEn ? 'Tested' : 'Sudah Diuji'}</span>
                            <p>{implementationStatus.tested.join(' ')}</p>
                          </div>
                          <div className="status-matrix-card status-wip">
                            <span className="status-matrix-label">{isEn ? 'In Development' : 'Masih Dalam Pengembangan'}</span>
                            <p>{implementationStatus.inDevelopment.join(' ')}</p>
                          </div>
                          <div className="status-matrix-card status-pending">
                            <span className="status-matrix-label">{isEn ? 'Operational Note' : 'Catatan Operasional'}</span>
                            <p>{implementationStatus.notFullyTested.join(' ')}</p>
                          </div>
                        </div>
                      )}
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
                            <strong>{isEn ? 'Lightweight Assets & Fast Bundling:' : 'Aset Ringan & Bundel Cepat:'}</strong>{' '}
                            {isEn
                              ? 'Built with Vite and compressed WebP assets to keep mobile page loads light.'
                              : 'Menggunakan Vite dan aset WebP terkompresi agar waktu muat di jaringan seluler tetap ringan.'}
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

      {/* Interactive Screenshot Lightbox */}
      {activeShot && (
        <div
          className="project-lightbox-backdrop"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label={isEn ? activeShot.titleEn : activeShot.titleId}
        >
          <div
            className="project-lightbox-dialog"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="project-lightbox-header">
              <h3 className="project-lightbox-title">
                [{activeShotIndex + 1}/{galleryShots.length}] {isEn ? activeShot.titleEn : activeShot.titleId}
              </h3>
              <button
                type="button"
                className="project-lightbox-close"
                onClick={closeLightbox}
                aria-label={isEn ? 'Close screenshot preview' : 'Tutup pratinjau gambar'}
              >
                &times;
              </button>
            </div>
            <div className="project-lightbox-body">
              <button
                type="button"
                className="project-lightbox-nav"
                onClick={prevShot}
                aria-label={isEn ? 'Previous screenshot' : 'Gambar sebelumnya'}
              >
                ←
              </button>
              <picture>
                {activeShot.src.endsWith('.webp') && (
                  <source srcSet={activeShot.src} type="image/webp" />
                )}
                <img
                  src={activeShot.fallbackSrc || activeShot.src}
                  alt={isEn ? activeShot.altEn : activeShot.altId}
                  width={activeShot.width}
                  height={activeShot.height}
                  className="project-lightbox-img"
                />
              </picture>
              <button
                type="button"
                className="project-lightbox-nav"
                onClick={nextShot}
                aria-label={isEn ? 'Next screenshot' : 'Gambar berikutnya'}
              >
                →
              </button>
            </div>
            <div className="project-lightbox-footer">
              {isEn ? activeShot.captionEn : activeShot.captionId}
            </div>
          </div>
        </div>
      )}
    </main>
  )
}

export default ProjectDetailPage
