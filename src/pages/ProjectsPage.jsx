import React from 'react'
import { Link } from 'react-router-dom'
import SEO from '../components/common/SEO'
import Reveal from '../components/common/Reveal'
import BrowserPreviewFrame from '../components/ui/BrowserPreviewFrame'
import { useLanguage } from '../context/LanguageContext'
import { projectsData } from '../data/portfolioData'
import siteConfig from '../config/site'
import './DetailPages.css'

function ProjectsPage() {
  const { lang, t } = useLanguage()
  const isEn = lang === 'EN'

  const projectsSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Karya & Proyek Resmi Reski Setiawan',
    description:
      'Katalog proyek Reski Setiawan: aplikasi Android OmniSphere, AURA GLOBAL Web Studio, LifeHub AI Workspace, NEXUS AI OFFICE, dan robot asisten suara AI ALEKSA.',
    url: `${siteConfig.siteUrl}/proyek`,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: projectsData.length,
      itemListElement: projectsData.map((p, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        url: `${siteConfig.siteUrl}/proyek/${p.slug}`,
        name: p.title,
        description: p.oneLiner,
        image: {
          '@type': 'ImageObject',
          url: `${siteConfig.siteUrl}${p.image}`,
          contentUrl: `${siteConfig.siteUrl}${p.image}`,
          caption: `${p.title} - Karya Reski Setiawan`,
        },
      })),
    },
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Beranda', item: siteConfig.siteUrl },
        { '@type': 'ListItem', position: 2, name: 'Karya & Proyek', item: `${siteConfig.siteUrl}/proyek` },
      ],
    },
  }

  return (
    <main className="detail-page-wrap page-enter" style={{ minHeight: '80vh', paddingTop: 'calc(var(--nav-height, 80px) + 2rem)', paddingBottom: '6rem' }}>
      <SEO
        title="Karya & Proyek Digital – Reski Setiawan"
        description="Katalog proyek Reski Setiawan: OmniSphere (Flutter Android), AURA GLOBAL Web Studio, LifeHub AI Workspace, NEXUS AI OFFICE, dan robot AI ALEKSA."
        path="/proyek"
        image="/images/og-image.png"
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectsSchema) }}
      />

      <div className="container">
        {/* Navigation Bar */}
        <div className="detail-nav-bar">
          <Link to="/" className="back-btn" aria-label={t('projects_back_home')}>
            <span aria-hidden="true">←</span>
            <span>{t('projects_back_home')}</span>
          </Link>
          <div className="detail-status-pill">
            <span className="status-dot status-dot-pulse"></span>
            <span>
              {isEn
                ? `${projectsData.length} Verified Projects`
                : `${projectsData.length} Karya & Proyek Terverifikasi`}
            </span>
          </div>
        </div>

        {/* Header Block */}
        <header className="detail-header-block">
          <div className="reading-accent-bar" />
          <div className="detail-badges-row">
            <span className="detail-pill-tag">{t('projects_catalog_pill')}</span>
          </div>
          <div className="detail-title-row">
            <h1 className="detail-title">{t('projects_catalog_title')}</h1>
          </div>
          <p className="detail-lead">{t('projects_catalog_lead')}</p>
        </header>

        {/* Projects List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
          {projectsData.map((project, index) => {
            const title = isEn && project.titleEn ? project.titleEn : project.title
            const oneLiner = isEn && project.oneLinerEn ? project.oneLinerEn : project.oneLiner
            const category = isEn && project.categoryEn ? project.categoryEn : project.category
            const status = isEn && project.statusEn ? project.statusEn : project.status
            const alt = isEn && project.imageAltEn ? project.imageAltEn : project.imageAlt
            const pills =
              isEn && project.tagsEn
                ? project.tagsEn
                : project.tags && project.tags.length > 0
                  ? project.tags
                  : project.techList
            const isHeroFeatured = Boolean(project.isFeaturedHero)

            return (
              <Reveal key={project.id} effect="fade-up" delay={index * 90}>
                <article
                  className={`detail-card projects-catalog-card ${isHeroFeatured ? 'projects-catalog-featured' : ''}`}
                >
                  {/* Visual Frame (clickable to detail page first) */}
                  <Link
                    to={`/proyek/${project.slug}`}
                    className="projects-catalog-media-link"
                    aria-label={isEn ? `View ${title} details` : `Lihat detail ${title}`}
                  >
                    <BrowserPreviewFrame
                      title={title}
                      imageSrc={project.image}
                      fallbackSrc={project.imageJpg}
                      alt={alt}
                      imgWidth={project.imageWidth || 1440}
                      imgHeight={project.imageHeight || 900}
                      isConcept={project.isConcept}
                      mediaStyle={project.mediaStyle || 'browser'}
                      loading={index === 0 ? 'eager' : 'lazy'}
                      fetchPriority={index === 0 ? 'high' : undefined}
                      aspectRatio={isHeroFeatured ? '16/11' : '16/10'}
                      minHeight={isHeroFeatured ? '290px' : '240px'}
                    />
                  </Link>

                  {/* Details */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.95rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
                      {isHeroFeatured && (
                        <span className="featured-inline-badge">{t('projects_featured_badge')}</span>
                      )}
                      <span
                        style={{
                          fontSize: '0.75rem',
                          fontWeight: 800,
                          color: 'var(--accent-orange, #ea580c)',
                          textTransform: 'uppercase',
                        }}
                      >
                        {category} · [{project.tag}]
                      </span>
                      <span className="side-badge-status">{status}</span>
                    </div>

                    <h2 style={{ fontSize: '1.75rem', fontWeight: 850, color: 'var(--text-primary)', lineHeight: 1.2 }}>
                      <Link to={`/proyek/${project.slug}`}>{title}</Link>
                    </h2>

                    <p style={{ fontSize: '0.95rem', lineHeight: 1.7, color: 'var(--text-secondary)' }}>
                      {oneLiner}
                    </p>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginTop: '0.15rem' }}>
                      {(pills || []).map((pill) => (
                        <span key={pill} className="tech-pill">
                          {pill}
                        </span>
                      ))}
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '0.75rem', flexWrap: 'wrap' }}>
                      <Link to={`/proyek/${project.slug}`} className="secondary-cta-btn">
                        <span>{t('projects_detail_cta')}</span>
                        <span aria-hidden="true">→</span>
                      </Link>

                      {project.hasExternalLink && project.link && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="external-live-btn"
                          style={{ padding: '0.55rem 1.25rem', fontSize: '0.875rem' }}
                        >
                          <span>{t('projects_open_site')}</span>
                          <span aria-hidden="true">↗</span>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </main>
  )
}

export default ProjectsPage
