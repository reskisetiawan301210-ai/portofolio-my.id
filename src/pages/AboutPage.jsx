import React from 'react'
import { Link } from 'react-router-dom'
import SEO from '../components/common/SEO'
import SectionHeader from '../components/common/SectionHeader'
import Reveal from '../components/common/Reveal'
import { techStackData } from '../data/portfolioData'
import siteConfig, { getVerifiedSameAs } from '../config/site'
import useJsonLd from '../utils/useJsonLd'
import './DetailPages.css'

function AboutPage() {
  const aboutSchema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'Profil Reski Setiawan – Software Developer & Web Developer',
    description:
      'Profil Reski Setiawan, Software Developer dan Web Developer asal Majalengka, Jawa Barat. Siswa SMKN 1 Talaga — Rekayasa Perangkat Lunak.',
    url: `${siteConfig.siteUrl}/profil`,
    mainEntity: {
      '@type': 'Person',
      '@id': `${siteConfig.siteUrl}/#person`,
      name: siteConfig.name,
      jobTitle: siteConfig.role,
      url: siteConfig.siteUrl,
      image: `${siteConfig.siteUrl}/images/og-image.png`,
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
        { '@type': 'ListItem', position: 1, name: 'Beranda', item: siteConfig.siteUrl },
        { '@type': 'ListItem', position: 2, name: 'Profil', item: `${siteConfig.siteUrl}/profil` },
      ],
    },
  }

  useJsonLd(aboutSchema)

  return (
    <main className="detail-page-wrap page-enter" style={{ minHeight: '80vh', paddingTop: 'calc(var(--nav-height, 80px) + 2rem)', paddingBottom: '6rem' }}>
      <SEO
        title="Profil Reski Setiawan – Software Developer & Web Developer"
        description="Profil Reski Setiawan, Software Developer dan Web Developer asal Majalengka, Jawa Barat. Siswa SMKN 1 Talaga — Rekayasa Perangkat Lunak."
        path="/profil"
        image="/images/og-image.png"
      />

      <div className="container">
        {/* Navigation Bar */}
        <div className="detail-nav-bar">
          <Link to="/" className="back-btn" aria-label="Kembali ke Beranda">
            <span aria-hidden="true">←</span>
            <span>Kembali ke Beranda</span>
          </Link>
          <div className="detail-status-pill">
            <span className="status-dot status-dot-pulse"></span>
            <span className="pill-accent-emerald" style={{ padding: '0.15rem 0.6rem', borderRadius: '9999px', fontWeight: 700 }}>
              Software Developer &amp; Web Developer
            </span>
          </div>
        </div>

        {/* Section Header */}
        <Reveal effect="fade-up" delay={0}>
          <SectionHeader
            title="TENTANG SAYA"
            watermark="PROFIL"
            meta="Perkenalan, Minat, &amp; Filosofi Kerja"
          />
        </Reveal>

        {/* Header Block */}
        <header className="detail-header-block">
          <div className="reading-accent-bar" />
          <Reveal effect="fade-up" delay={80}>
            <div className="detail-badges-row">
              <span className="detail-pill-tag">/ BIOGRAFI PERSONAL</span>
              <span className="detail-pill-status pill-accent-emerald">SMKN 1 TALAGA</span>
              <span className="detail-pill-status pill-accent-blue">WEB DEVELOPER</span>
              <span className="detail-pill-status pill-accent-orange">IOT &amp; CYBERSECURITY</span>
            </div>
            <div className="detail-title-row">
              <h1 className="detail-title">Tentang Reski Setiawan</h1>
            </div>
            <p className="detail-lead">
              Saya <strong>Reski Setiawan</strong>, Software Developer dan Web Developer dari Majalengka, Jawa Barat (Siswa SMKN 1 Talaga — Rekayasa Perangkat Lunak). Pekerjaan saya berfokus pada aplikasi web, aplikasi Android dengan Flutter dan Rust DSP, perangkat keras ESP32-S3, serta dasar keamanan siber.
            </p>
          </Reveal>
        </header>

        {/* Content Grid */}
        <div className="detail-content-grid">
          {/* Main Column */}
          <article className="detail-main-col">
            {/* Siapa Saya & Alasan Tertarik pada Teknologi */}
            <Reveal effect="fade-up" delay={120}>
              <div className="detail-card">
                <h2 className="detail-card-title">
                  <span className="pill-accent-blue" style={{ padding: '0.2rem 0.5rem', borderRadius: '6px', fontSize: '0.85rem' }}>01</span>
                  <span>Siapa Saya &amp; Mengapa Saya Tertarik pada Teknologi</span>
                </h2>
                <div className="detail-prose">
                  <p>
                    Saya adalah seorang pelajar dan pengembang perangkat lunak dari Jawa Barat, Indonesia. Sejak pertama kali mengenal komputer, saya selalu terpesona pada bagaimana barisan kode instruksi yang logis dapat diterjemahkan menjadi antarmuka interaktif yang membantu ribuan orang menyelesaikan tugas sehari-hari.
                  </p>
                  <p>
                    Saya tertarik pada perangkat lunak yang benar-benar memecahkan masalah harian. Fokus saya ada pada kecepatan muat halaman, navigasi yang jelas, dan kode yang tetap mudah dirawat saat fitur bertambah.
                  </p>
                  <div className="detail-callout callout-blue">
                    <p>
                      <strong>Filosofi Saya:</strong> Produk digital terbaik adalah produk yang benar-benar dipakai dan memberi kemudahan bagi penggunanya. Setiap proyek yang saya kerjakan selalu berawal dari pertanyaan: <em>"Masalah apa yang sedang ingin diselesaikan?"</em>
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Tiga Inisiatif yang Sedang Saya Bangun */}
            <Reveal effect="fade-up" delay={180}>
              <div className="detail-card">
                <h2 className="detail-card-title">
                  <span className="pill-accent-orange" style={{ padding: '0.2rem 0.5rem', borderRadius: '6px', fontSize: '0.85rem' }}>02</span>
                  <span>Aktivitas &amp; Proyek yang Sedang Saya Jalankan</span>
                </h2>
                <div className="detail-prose">
                  <p>
                    Saat ini waktu saya di luar jam sekolah dihabiskan untuk mengembangkan dan memelihara empat inisiatif utama:
                  </p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginTop: '1rem' }}>
                    <div style={{ padding: '1.25rem', borderRadius: '12px', background: 'var(--bg-secondary)', border: '1px solid var(--border-light)' }}>
                      <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.35rem' }}>
                        1. <Link to="/proyek/omnisphere" style={{ color: 'var(--accent-blue)', textDecoration: 'none' }}>OmniSphere ↗</Link>
                      </h3>
                      <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                        Aplikasi pemutar musik Android buatan sendiri dengan antarmuka Flutter, pipeline audio Media3/Kotlin, dan mesin pemrosesan audio Rust DSP (JNI).
                      </p>
                    </div>

                    <div style={{ padding: '1.25rem', borderRadius: '12px', background: 'var(--bg-secondary)', border: '1px solid var(--border-light)' }}>
                      <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.35rem' }}>
                        2. <Link to="/proyek/lifehub-ai" style={{ color: 'var(--accent-blue)', textDecoration: 'none' }}>LifeHub AI Workspace ↗</Link>
                      </h3>
                      <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                        Sebagai solo developer, saya merancang dan mengoperasikan platform personal workspace produktivitas yang menyatukan pencatatan tugas, catatan kilat, dan keuangan harian. Dilengkapi alur Supabase Cloud, Guest Mode tanpa login wajib, dan kapabilitas Progressive Web App (PWA).
                      </p>
                    </div>

                    <div style={{ padding: '1.25rem', borderRadius: '12px', background: 'var(--bg-secondary)', border: '1px solid var(--border-light)' }}>
                      <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.35rem' }}>
                        3. <Link to="/proyek/aleksa-robot-ai" style={{ color: 'var(--accent-orange)', textDecoration: 'none' }}>ALEKSA, Robot Asisten Suara AI ↗</Link>
                      </h3>
                      <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                        Robot asisten suara AI berbasis ESP32-S3-N16R8 dengan dukungan board layar ILI9341 kustom, perbaikan I2S MAX98357A, dan pemutar radio MP3 berbasis PSRAM di atas basis XiaoZhi v2.6.0.
                      </p>
                    </div>

                    <div style={{ padding: '1.25rem', borderRadius: '12px', background: 'var(--bg-secondary)', border: '1px solid var(--border-light)' }}>
                      <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.35rem' }}>
                        4. <Link to="/proyek/nexus-ai-office" style={{ color: 'var(--accent-purple)', textDecoration: 'none' }}>NEXUS AI OFFICE (NEXUS Kantor AI) ↗</Link>
                      </h3>
                      <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                        Sebuah proyek eksplorasi arsitektur konseptual yang meneliti bagaimana beberapa agen kecerdasan buatan dapat bekerja sama secara harmonis di dalam satu shared workspace virtual.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Cara Saya Belajar & Disiplin Belajar */}
            <Reveal effect="fade-up" delay={240}>
              <div className="detail-card">
                <h2 className="detail-card-title">
                  <span className="pill-accent-emerald" style={{ padding: '0.2rem 0.5rem', borderRadius: '6px', fontSize: '0.85rem' }}>03</span>
                  <span>Cara Saya Belajar &amp; Membagi Waktu</span>
                </h2>
                <div className="detail-prose">
                  <p>
                    Sebagai <strong>Siswa SMKN 1 Talaga — Rekayasa Perangkat Lunak</strong>, saya memadukan dasar algoritma, logika pemrograman, dan pemodelan basis data dari sekolah dengan pengerjaan proyek perangkat lunak secara mandiri.
                  </p>
                  <p>
                    Di luar jam sekolah, saya mengatur jadwal belajar mandiri secara teratur:
                  </p>
                  <ul className="detail-list">
                    <li className="detail-list-item">
                      <span className="detail-list-bullet">▪</span>
                      <span><strong>Membaca Dokumentasi Resmi:</strong> Membiasakan diri merujuk dokumentasi MDN Web Docs, React, Flutter, ESP-IDF, dan Supabase agar memahami perilaku sistem hingga ke akar masalahnya.</span>
                    </li>
                    <li className="detail-list-item">
                      <span className="detail-list-bullet">▪</span>
                      <span><strong>Menguji Pemahaman Lewat Sertifikasi:</strong> Mengikuti pelatihan dan ujian terverifikasi di freeCodeCamp (Responsive Web Design), Dicoding (Belajar Dasar AI), Cisco (Introduction to Cybersecurity), Fortinet (NSE 3 &amp; FortiGate 7.6), Google, SoloLearn, dan IBM SkillsBuild.</span>
                    </li>
                    <li className="detail-list-item">
                      <span className="detail-list-bullet">▪</span>
                      <span><strong>Langsung Dipraktikkan di Proyek:</strong> Konsep baru yang saya pelajari langsung diterapkan pada fitur nyata di OmniSphere, LifeHub AI, atau firmware ESP32-S3 ALEKSA.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </Reveal>

            {/* Arah Pengembangan Diri Jangka Panjang */}
            <Reveal effect="fade-up" delay={300}>
              <div className="detail-card">
                <h2 className="detail-card-title">
                  <span className="pill-accent-purple" style={{ padding: '0.2rem 0.5rem', borderRadius: '6px', fontSize: '0.85rem' }}>04</span>
                  <span>Arah Pengembangan Diri &amp; Komitmen</span>
                </h2>
                <div className="detail-prose">
                  <p>
                    Saya memandang perjalanan di dunia rekayasa perangkat lunak sebagai maraton jangka panjang. Oleh karena itu, arah pengembangan diri saya ke depan difokuskan pada:
                  </p>
                  <ul className="detail-list">
                    <li className="detail-list-item">
                      <span className="detail-list-bullet">✦</span>
                      <span><strong>Memperdalam Rekayasa Perangkat Lunak:</strong> Mempelajari pola desain arsitektur (software architecture patterns), pengujian otomatis, dan optimasi performa skala besar.</span>
                    </li>
                    <li className="detail-list-item">
                      <span className="detail-list-bullet">✦</span>
                      <span><strong>Eksplorasi AI &amp; Keamanan Siber:</strong> Terus mempelajari bagaimana model kecerdasan buatan dapat diintegrasikan secara aman dan efisien dengan standar keamanan zero-trust.</span>
                    </li>
                    <li className="detail-list-item">
                      <span className="detail-list-bullet">✦</span>
                      <span><strong>Konsistensi &amp; Integritas:</strong> Menjaga kejujuran dalam setiap karya, tidak pernah mengklaim hal yang belum dikerjakan, dan selalu mengutamakan hasil kerja yang dapat diuji.</span>
                    </li>
                  </ul>
                  <div className="detail-callout callout-emerald" style={{ marginTop: '1.5rem' }}>
                    <p>
                      Bagi saya, menjadi seorang developer bukan tentang gelar atau klaim kepakaran, melainkan tentang kemampuan memecahkan masalah dengan rendah hati, teliti, dan konsisten menghadirkan solusi yang bermanfaat bagi sesama.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </article>

          {/* Sidebar Column */}
          <aside className="detail-sidebar-col">
            <Reveal effect="fade-up" delay={150}>
              <div className="detail-side-card">
                <span className="side-card-label">Identitas Resmi</span>
                <span style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-primary)' }}>Reski Setiawan</span>
                <span className="side-badge-status pill-accent-emerald">Siswa SMKN 1 Talaga — Rekayasa Perangkat Lunak</span>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.5rem', lineHeight: 1.5 }}>
                  SMKN 1 Talaga, Majalengka, Jawa Barat, Indonesia.
                </p>
              </div>
            </Reveal>

            <Reveal effect="fade-up" delay={220}>
              <div className="detail-side-card">
                <span className="side-card-label">Tech Stack Utama</span>
                <div className="tech-pills-wrap">
                  {techStackData.slice(0, 10).map((tech) => (
                    <span key={tech.name} className="tech-pill">
                      {tech.name}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal effect="fade-up" delay={290}>
              <div className="detail-side-card">
                <span className="side-card-label">Halaman Pendidikan</span>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '0.5rem' }}>
                  Baca ringkasan latar belakang pendidikan Rekayasa Perangkat Lunak di SMKN 1 Talaga dan praktik belajar mandiri.
                </p>
                <Link to="/pendidikan" className="secondary-cta-btn" style={{ justifyContent: 'center' }}>
                  Buka Halaman Pendidikan ↗
                </Link>
              </div>
            </Reveal>

            <Reveal effect="fade-up" delay={360}>
              <div className="detail-side-card">
                <span className="side-card-label">Perjalanan Belajar</span>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '0.5rem' }}>
                  Simak kronologi dari baris kode pertama hingga merilis produk LifeHub AI dan riset teknologi.
                </p>
                <Link to="/perjalanan" className="secondary-cta-btn" style={{ justifyContent: 'center' }}>
                  Buka Perjalanan Saya ↗
                </Link>
              </div>
            </Reveal>

            <Reveal effect="fade-up" delay={420}>
              <div className="detail-side-card">
                <span className="side-card-label">FAQ &amp; Filosofi Kerja</span>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '0.5rem' }}>
                  Baca jawaban seputar keahlian, status siswa SMK, dan filosofi rekayasa perangkat lunak.
                </p>
                <Link to="/blog/faq-reski-setiawan-pendidikan-proyek-keahlian" className="secondary-cta-btn" style={{ justifyContent: 'center', marginBottom: '0.5rem' }}>
                  Buka FAQ Reski Setiawan ↗
                </Link>
                <Link to="/blog/siapa-reski-setiawan-profil-software-engineer-web-developer" className="secondary-cta-btn" style={{ justifyContent: 'center' }}>
                  Filosofi Rekayasa ↗
                </Link>
              </div>
            </Reveal>
          </aside>
        </div>

        {/* Bottom CTA Block */}
        <Reveal effect="fade-up" delay={450}>
          <div className="detail-cta-block">
            <h2 className="detail-cta-title">Tertarik Berdiskusi atau Bekerja Sama?</h2>
            <p className="detail-cta-desc">
              Silakan hubungi saya untuk membahas pembuatan website usaha, kolaborasi proyek, atau sekadar berbagi wawasan seputar dunia pemrograman.
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              <Link to="/kontak" className="external-live-btn" style={{ padding: '0.85rem 2.25rem' }}>
                <span>Hubungi Reski Setiawan</span>
                <span>↗</span>
              </Link>
              <Link to="/proyek" className="secondary-cta-btn" style={{ padding: '0.85rem 2.25rem' }}>
                <span>Lihat Karya Pilihan</span>
                <span>↗</span>
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </main>
  )
}

export default AboutPage
