import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import SectionHeader from '../../components/common/SectionHeader'
import BrowserPreviewFrame from '../../components/ui/BrowserPreviewFrame'
import Reveal from '../../components/common/Reveal'
import { useLanguage } from '../../context/LanguageContext'
import { projectsData } from '../../data/portfolioData'
import './Projects.css'

function Projects() {
  const { lang, t } = useLanguage()
  const isEn = lang === 'EN'
  const [activeTab, setActiveTab] = useState('All')

  // Tabs filter dinamis dengan terjemahan
  const filterTabs = [
    { label: t('projects_all'), key: 'All' },
    { label: t('projects_real'), key: 'Real' },
    { label: t('projects_concept'), key: 'Concept' },
  ]

  const displayedProjects = (projectsData || []).filter((p) => {
    if (activeTab === 'All') return true
    if (activeTab === 'Real') return !p.isConcept
    if (activeTab === 'Concept') return p.isConcept
    return true
  })

  return (
    <section className="projects-section" id="projects">
      <div className="container">
        {/* Header: /SELECTED WORK with PORTFOLIO Watermark */}
        <Reveal effect="fade-up" delay={0}>
          <SectionHeader
            title={t('projects_title')}
            watermark={t('projects_watermark')}
            meta={t('projects_meta')}
          />
        </Reveal>

        {/* Filter Bar Row: Left Tabs + Right "View All Work ↗" */}
        <Reveal effect="fade-up" delay={120}>
          <div className="projects-control-bar">
            <div className="filter-tabs-group">
              {filterTabs.map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  className={`filter-tab-btn ${activeTab === tab.key ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab.key)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="view-all-wrap">
              <Link
                to="/proyek"
                className="view-all-btn"
                aria-label={isEn ? 'Open complete projects catalog' : 'Buka katalog lengkap semua karya'}
              >
                <span>{t('projects_view_all')}</span>
                <span className="arrow" aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </Reveal>

        {/* 2-Column Grid of Showcase Project Cards (Featured Wide Card First) */}
        <div className="projects-grid-2col">
          {displayedProjects.map((item, index) => {
            const title = isEn && item.titleEn ? item.titleEn : item.title
            const desc = isEn && item.oneLinerEn ? item.oneLinerEn : item.oneLiner
            const category = isEn && item.categoryEn ? item.categoryEn : item.category
            const status = isEn && item.statusEn ? item.statusEn : item.status
            const alt = isEn && item.imageAltEn ? item.imageAltEn : item.imageAlt
            const chips = isEn && item.tagsEn ? item.tagsEn : item.tags
            const isHeroWide = Boolean(item.isFeaturedHero)

            return (
              <Reveal
                key={item.id}
                effect="scale-up"
                delay={100 + index * 80}
                className={isHeroWide ? 'project-grid-span-full' : ''}
              >
                <Link
                  to={`/proyek/${item.slug}`}
                  className={`project-showcase-card ${isHeroWide ? 'project-showcase-featured' : ''}`}
                  aria-label={isEn ? `Open project details for ${title}` : `Buka detail proyek ${title}`}
                >
                  {/* Media Preview Box */}
                  <div className="project-media-box">
                    <div className={`project-badge-pill ${isHeroWide ? 'badge-featured-pill' : ''}`}>
                      <span>
                        {isHeroWide
                          ? t('projects_featured_badge')
                          : item.isConcept
                            ? 'EXPLORATION'
                            : 'REAL PROJECT'}
                      </span>
                    </div>

                    <div className="project-media-inner">
                      <BrowserPreviewFrame
                        title={title}
                        imageSrc={item.image}
                        fallbackSrc={item.imageJpg}
                        alt={alt}
                        imgWidth={item.imageWidth || 1440}
                        imgHeight={item.imageHeight || 900}
                        isConcept={item.isConcept}
                        mediaStyle={item.mediaStyle || 'browser'}
                        loading="lazy"
                        aspectRatio={isHeroWide ? '16/11' : '16/10'}
                        minHeight={isHeroWide ? '300px' : '240px'}
                        className="project-frame"
                      />
                    </div>
                  </div>

                  {/* Typography & Metadata Below/Beside Card */}
                  <div className="project-meta-bottom">
                    {isHeroWide && (
                      <span className="project-featured-kicker">
                        {isEn ? 'FEATURED PROJECT · ANDROID APP' : 'PROYEK UNGGULAN · APLIKASI ANDROID'}
                      </span>
                    )}
                    <h3 className="project-card-title">{title}</h3>
                    {desc && <p className="project-card-desc">{desc}</p>}
                    <div className="project-chips-row">
                      {chips && chips.length > 0 ? (
                        chips.map((tag) => (
                          <span key={tag} className="project-chip">
                            {tag}
                          </span>
                        ))
                      ) : (
                        <>
                          <span className="project-chip">{category}</span>
                          <span className="project-chip">{item.institution || status}</span>
                        </>
                      )}
                    </div>
                    {isHeroWide && (
                      <span className="project-featured-cta">
                        <span>{t('projects_detail_cta')}</span>
                        <span aria-hidden="true">→</span>
                      </span>
                    )}
                  </div>
                </Link>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Projects
