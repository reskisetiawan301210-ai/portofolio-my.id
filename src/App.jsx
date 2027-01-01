import React, { Suspense } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import ScrollToTop from './components/common/ScrollToTop'
import ErrorBoundary from './components/common/ErrorBoundary'
import { LanguageProvider } from './context/LanguageContext'
import HomePage from './pages/HomePage'

// Code-splitting per rute via React.lazy untuk optimasi performa dan Core Web Vitals
const ServiceDetailPage = React.lazy(() => import('./pages/ServiceDetailPage'))
const ProjectDetailPage = React.lazy(() => import('./pages/ProjectDetailPage'))
const EducationDetailPage = React.lazy(() => import('./pages/EducationDetailPage'))
const FocusAreaDetailPage = React.lazy(() => import('./pages/FocusAreaDetailPage'))
const CertificatesPage = React.lazy(() => import('./pages/CertificatesPage'))
const AboutPage = React.lazy(() => import('./pages/AboutPage'))
const JourneyPage = React.lazy(() => import('./pages/JourneyPage'))
const ProjectsPage = React.lazy(() => import('./pages/ProjectsPage'))
const ServicesPage = React.lazy(() => import('./pages/ServicesPage'))
const BlogPage = React.lazy(() => import('./pages/BlogPage'))
const ArticleDetailPage = React.lazy(() => import('./pages/ArticleDetailPage'))
const ContactPage = React.lazy(() => import('./pages/ContactPage'))
const NotFoundPage = React.lazy(() => import('./pages/NotFoundPage'))

function RouteLoadingFallback() {
  return (
    <div
      style={{
        minHeight: '60vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'var(--bg-primary, #fbfbfb)',
        color: 'var(--text-muted, #949ba8)',
        fontSize: '0.875rem',
        fontWeight: 600,
        letterSpacing: '0.05em',
      }}
    >
      <span>MEMUAT HALAMAN...</span>
    </div>
  )
}

function App() {
  return (
    <LanguageProvider>
      <Router>
        <div className="portfolio-app">
          {/* Reset scroll position to top on navigation */}
          <ScrollToTop />

          {/* Global Navbar */}
          <ErrorBoundary>
            <Navbar />
          </ErrorBoundary>

          {/* Routes Switcher */}
          <Suspense fallback={<RouteLoadingFallback />}>
            <Routes>
            {/* Beranda Utama */}
            <Route path="/" element={<HomePage />} />

            {/* Detail Layanan */}
            <Route path="/layanan/:slug" element={<ServiceDetailPage />} />

            {/* Redirect rute proyek lama ke ALEKSA agar URL terindeks tidak 404 */}
            <Route
              path="/proyek/iot-embedded-automation"
              element={<Navigate to="/proyek/aleksa-robot-ai" replace />}
            />

            {/* Detail Proyek */}
            <Route path="/proyek/:slug" element={<ProjectDetailPage />} />

            {/* Konsolidasi rute pengalaman proyek lama ke halaman proyek kanonis */}
            <Route
              path="/pengalaman/aura-global"
              element={<Navigate to="/proyek/aura-global" replace />}
            />
            <Route
              path="/pengalaman/lifehub-ai"
              element={<Navigate to="/proyek/lifehub-ai" replace />}
            />
            <Route
              path="/pengalaman/nexus-ai-office"
              element={<Navigate to="/proyek/nexus-ai-office" replace />}
            />

            {/* Detail Pengalaman / Inisiatif (fallback 404 untuk slug tak dikenal) */}
            <Route path="/pengalaman/:slug" element={<NotFoundPage />} />

            {/* Detail Pendidikan & Kurikulum */}
            <Route path="/pendidikan" element={<EducationDetailPage />} />

            {/* Detail Area Fokus / Jalur Belajar */}
            <Route path="/area-fokus/:slug" element={<FocusAreaDetailPage />} />

            {/* Rute Mandiri Halaman Utama */}
            <Route path="/tentang" element={<Navigate to="/profil" replace />} />
            <Route path="/profil" element={<AboutPage />} />
            <Route path="/perjalanan" element={<JourneyPage />} />
            <Route path="/pengalaman" element={<Navigate to="/perjalanan" replace />} />
            <Route path="/proyek" element={<ProjectsPage />} />
            <Route path="/layanan" element={<ServicesPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<ArticleDetailPage />} />
            <Route path="/kontak" element={<ContactPage />} />

            {/* Halaman Dedikasi Kredensial & Sertifikat */}
            <Route path="/sertifikat" element={<CertificatesPage />} />

            {/* Halaman 404 Selaras Desain */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>

        {/* Global Footer */}
        <ErrorBoundary>
          <Footer />
        </ErrorBoundary>
      </div>
    </Router>
  </LanguageProvider>
  )
}

export default App
