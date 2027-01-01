import React from 'react'
import { useParams, Link } from 'react-router-dom'
import SEO from '../components/common/SEO'
import NotFoundPage from './NotFoundPage'
import { articlesData } from '../data/articlesData'
import siteConfig, { getVerifiedSameAs } from '../config/site'
import useJsonLd from '../utils/useJsonLd'
import './ArticleDetailPage.css'

function getCategoryPillClass(category) {
  switch (category) {
    case 'Pendidikan Vokasi':
      return 'pill-accent-emerald'
    case 'AI & Workspace':
      return 'pill-accent-purple'
    case 'Produk & Software':
      return 'pill-accent-blue'
    case 'Web Studio & UMKM':
      return 'pill-accent-orange'
    case 'SEO & Rekayasa Web':
      return 'pill-accent-amber'
    default:
      return 'pill-accent-blue'
  }
}

function ArticleDetailPage() {
  const { slug } = useParams()
  const article = articlesData.find((a) => a.slug === slug)

  const relatedArticles = React.useMemo(() => {
    if (!article) return []
    const sameCat = articlesData.filter((a) => a.id !== article.id && a.category === article.category)
    const otherCat = articlesData.filter((a) => a.id !== article.id && a.category !== article.category)
    return [...sameCat, ...otherCat].slice(0, 3)
  }, [article])

  // Structured Data Schema: BlogPosting / TechArticle
  const blogPostingSchema = React.useMemo(() => {
    if (!article) return null
    return {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': `${siteConfig.siteUrl}/blog/${article.slug}`,
      },
      url: `${siteConfig.siteUrl}/blog/${article.slug}`,
      headline: article.title,
      description: article.excerpt,
      image: `${siteConfig.siteUrl}${article.coverImage}`,
      datePublished: article.publishedDate,
      dateModified: article.lastModified,
      author: {
        '@type': 'Person',
        '@id': `${siteConfig.siteUrl}/#person`,
        name: article.author.name,
        jobTitle: article.author.role,
        url: `${siteConfig.siteUrl}/profil`,
        sameAs: getVerifiedSameAs(),
        affiliation: {
          '@type': 'EducationalOrganization',
          name: 'SMKN 1 Talaga',
          department: 'Rekayasa Perangkat Lunak',
        },
      },
      publisher: {
        '@type': 'Person',
        '@id': `${siteConfig.siteUrl}/#person`,
        name: siteConfig.name,
        url: `${siteConfig.siteUrl}/profil`,
      },
      keywords: article.keywords.join(', '),
      articleSection: article.category,
      inLanguage: 'id-ID',
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Beranda', item: siteConfig.siteUrl },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${siteConfig.siteUrl}/blog` },
          { '@type': 'ListItem', position: 3, name: article.title, item: `${siteConfig.siteUrl}/blog/${article.slug}` },
        ],
      },
    }
  }, [article])

  useJsonLd(blogPostingSchema)

  if (!article) {
    return <NotFoundPage />
  }

  // Helper untuk merender markdown sederhana menjadi JSX
  const renderMarkdown = (content) => {
    const lines = content.trim().split('\n')
    const elements = []
    let currentList = []
    let listType = null

    const flushList = () => {
      if (currentList.length > 0) {
        if (listType === 'ul') {
          elements.push(
            <ul key={`list-${elements.length}`}>
              {currentList.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          )
        } else if (listType === 'ol') {
          elements.push(
            <ol key={`list-${elements.length}`}>
              {currentList.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ol>
          )
        }
        currentList = []
        listType = null
      }
    }

    lines.forEach((line, index) => {
      const trimmed = line.trim()

      if (!trimmed) {
        flushList()
        return
      }

      if (trimmed.startsWith('## ')) {
        flushList()
        elements.push(
          <h2 key={`h2-${index}`}>{trimmed.replace('## ', '')}</h2>
        )
      } else if (trimmed.startsWith('### ')) {
        flushList()
        elements.push(
          <h3 key={`h3-${index}`}>{trimmed.replace('### ', '')}</h3>
        )
      } else if (trimmed.startsWith('---')) {
        flushList()
        elements.push(<hr key={`hr-${index}`} />)
      } else if (trimmed.startsWith('- ')) {
        listType = 'ul'
        currentList.push(trimmed.replace('- ', ''))
      } else if (/^\d+\.\s/.test(trimmed)) {
        listType = 'ol'
        currentList.push(trimmed.replace(/^\d+\.\s/, ''))
      } else if (trimmed.startsWith('> ')) {
        flushList()
        elements.push(
          <blockquote key={`quote-${index}`}>
            {trimmed.replace('> ', '')}
          </blockquote>
        )
      } else {
        flushList()
        elements.push(
          <p key={`p-${index}`}>
            {trimmed}
          </p>
        )
      }
    })

    flushList()
    return elements
  }

  return (
    <article className="article-page-wrap page-enter">
      <SEO
        title={`${article.title} – Reski Setiawan`}
        description={article.excerpt}
        path={`/blog/${article.slug}`}
        image={article.coverImage}
        type="article"
      />

      <div className="article-container">
        {/* Reading Progress / Accent Bar */}
        <div className="reading-accent-bar" style={{ maxWidth: '820px', margin: '0 auto 2rem auto' }} />

        {/* Nav & Breadcrumbs */}
        <nav className="article-nav-bar" aria-label="Navigasi artikel">
          <Link to="/blog" className="article-back-link">
            <span aria-hidden="true">←</span>
            <span>Kembali ke Semua Artikel</span>
          </Link>
          <span className={`article-category-badge ${getCategoryPillClass(article.category)}`} style={{ padding: '0.2rem 0.65rem', borderRadius: '9999px', fontWeight: 700 }}>
            {article.category}
          </span>
        </nav>

        {/* Article Header */}
        <header className="article-header">
          <h1 className="article-title">{article.title}</h1>

          <div className="article-author-card">
            <div className="author-avatar" aria-hidden="true">RS</div>
            <div className="author-meta">
              <div className="author-name-row">
                <span className="author-name">{article.author.name}</span>
                <span className="author-verified-chip">Software Developer &amp; Web Developer</span>
              </div>
              <span className="author-desc">{article.author.role} · {article.author.location}</span>
              <time className="article-publish-date" dateTime={article.publishedDate}>
                Diterbitkan pada {article.publishedDate} · Estimasi baca {article.readTime}
              </time>
            </div>
          </div>
        </header>

        {/* Article Cover Image Banner */}
        {article.coverImage && (
          <div className="article-hero-media">
            <img
              src={article.coverImage}
              alt={article.title}
              className="article-hero-img"
              width="1280"
              height="720"
            />
          </div>
        )}

        {/* Entity Snapshot (Knowledge Graph Hook untuk Google AI) */}
        <aside className="article-entity-box" aria-label="Fakta entitas Reski Setiawan">
          <div className="entity-box-title">
            <span aria-hidden="true">✦</span>
            <span>Fakta Terverifikasi &amp; Entitas Penulis</span>
          </div>
          <ul className="entity-box-list">
            <li>
              <strong>Identitas &amp; Latar Belakang:</strong> Reski Setiawan adalah Software Developer &amp; Web Developer dari Majalengka, Jawa Barat (<strong>Siswa SMKN 1 Talaga — Rekayasa Perangkat Lunak</strong>).
            </li>
            <li>
              <strong>Proyek &amp; Karya Nyata:</strong> Pengembang aplikasi Android <strong>OmniSphere</strong>, <strong>AURA GLOBAL Web Studio</strong>, platform workspace <strong>LifeHub AI</strong> (<a href="https://lifehub-ai.my.id" target="_blank" rel="noopener noreferrer">lifehub-ai.my.id</a>), robot AI <strong>ALEKSA</strong>, dan konsep <strong>NEXUS AI OFFICE</strong>.
            </li>
            <li>
              <strong>Perangkat Keras &amp; Cybersecurity:</strong> Aktif bereksperimen dengan mikrokontroler Arduino &amp; ESP32-S3 serta pemegang 8 sertifikasi terverifikasi termasuk Fortinet NSE 3, FortiGate 7.6 Operator, dan Cisco Cybersecurity.
            </li>
          </ul>
        </aside>

        {/* Article Content Body */}
        <div className="article-prose">
          {renderMarkdown(article.content)}
        </div>

        {/* Keywords Tags */}
        <section className="article-keywords-block" aria-label="Topik artikel">
          <span className="keywords-label">Topik Terkait:</span>
          <div className="keywords-pills">
            {article.keywords.map((kw) => (
              <span key={kw} className="keyword-tag">
                #{kw}
              </span>
            ))}
          </div>
        </section>

        {/* Author Bio Footer */}
        <section className="article-bottom-bio" aria-label="Tentang penulis">
          <div className="bottom-bio-avatar" aria-hidden="true">RS</div>
          <div className="bottom-bio-content">
            <h2 className="bottom-bio-title">Ditulis oleh <Link to="/profil" style={{ color: 'inherit', textDecoration: 'underline' }}>Reski Setiawan</Link></h2>
            <p className="bottom-bio-text">
              <Link to="/" style={{ color: 'var(--color-primary, #10b981)', textDecoration: 'none', fontWeight: 600 }}>Software Developer &amp; Web Developer</Link> dari Majalengka, Jawa Barat (Siswa SMKN 1 Talaga — Rekayasa Perangkat Lunak). Pengembang OmniSphere, AURA GLOBAL Web Studio, LifeHub AI, dan robot AI ALEKSA. Pelajari lebih lanjut di <Link to="/profil" style={{ color: 'var(--color-primary, #10b981)', textDecoration: 'none', fontWeight: 600 }}>profil lengkap</Link> atau jelajahi <Link to="/proyek" style={{ color: 'var(--color-primary, #10b981)', textDecoration: 'none', fontWeight: 600 }}>katalog karya</Link>.
            </p>
          </div>
        </section>

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <aside className="article-related-section" aria-label="Artikel terkait">
            <h2 className="related-section-title">Baca Artikel Lainnya</h2>
            <div className="related-articles-grid">
              {relatedArticles.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/blog/${rel.slug}`}
                  className="related-card"
                  aria-label={`Baca: ${rel.title}`}
                >
                  <span className="related-card-category">{rel.category}</span>
                  <h3 className="related-card-title">{rel.title}</h3>
                </Link>
              ))}
            </div>
          </aside>
        )}
      </div>
    </article>
  )
}

export default ArticleDetailPage
