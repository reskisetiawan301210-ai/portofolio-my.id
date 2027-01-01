/**
 * Konfigurasi Terpusat Portofolio Reski Setiawan
 * 
 * - Domain publik dikelola melalui SITE_URL.
 * - Kanal kontak resmi: Email, GitHub, LinkedIn, Instagram, dan TikTok terverifikasi.
 * - Komponen UI hanya akan merender tombol kontak jika data telah terisi.
 */

// Domain produksi resmi
export const SITE_URL = 'https://reskisetiawan-dev.my.id'

/**
 * Memeriksa apakah SITE_URL sudah mengarah ke domain produksi yang sah dan aktif.
 */
export const isProductionDomainConfigured = () => {
  return (
    typeof SITE_URL === 'string' &&
    SITE_URL.startsWith('https://') &&
    !SITE_URL.includes('example.com') &&
    !SITE_URL.includes('localhost')
  )
}

export const siteConfig = {
  name: 'Reski Setiawan',
  role: 'Software Developer & Web Developer',
  school: 'SMKN 1 Talaga',
  program: 'Rekayasa Perangkat Lunak',
  educationLabel: 'Siswa SMKN 1 Talaga — Rekayasa Perangkat Lunak',
  title: 'Reski Setiawan – Software Developer & Web Developer',
  description:
    'Portofolio resmi Reski Setiawan, Software Developer & Web Developer asal Majalengka, Jawa Barat. Mengembangkan aplikasi Android OmniSphere, AURA GLOBAL Web Studio, LifeHub AI, dan robot AI ALEKSA.',
  location: 'Majalengka, Jawa Barat, Indonesia',
  siteUrl: SITE_URL,
  ogImage: '/images/og-image.png',
  entities: {
    omnisphere: `${SITE_URL}/proyek/omnisphere`,
    auraGlobal: 'https://auraglobal.my.id/',
    lifehub: 'https://lifehub-ai.my.id/',
    nexus: 'NEXUS AI OFFICE (NEXUS Kantor AI)',
    aleksa: `${SITE_URL}/proyek/aleksa-robot-ai`,
  },

  // KANAL KONTAK RESMI TERVERIFIKASI
  contacts: {
    email: 'reskisetiawan301210@gmail.com',
    github: {
      handle: 'reskisetiawan301210-ai',
      label: 'GitHub (@reskisetiawan301210-ai)',
      url: 'https://github.com/reskisetiawan301210-ai',
      title: 'GitHub: Reski Setiawan (@reskisetiawan301210-ai)',
    },
    linkedin: {
      handle: 'Reski Setiawan',
      label: 'Reski Setiawan (LinkedIn Profesional)',
      url: 'https://www.linkedin.com/in/reski-setiawan-320209432',
      title: 'LinkedIn Profesional: Reski Setiawan',
    },
    instagram: {
      handle: '@qariol',
      label: '@qariol (Instagram Personal)',
      url: 'https://www.instagram.com/qariol',
      title: 'Instagram Personal: @qariol',
    },
    tiktokOffice: {
      handle: '@nexus_office3',
      label: '@nexus_office3 (Personal / Proyek)',
      url: 'https://www.tiktok.com/@nexus_office3',
      title: 'TikTok Personal / Proyek: @nexus_office3',
    },
  },
}

/**
 * Daftar URL profil publik terverifikasi untuk Schema.org sameAs.
 */
export const getVerifiedSameAs = () =>
  [
    siteConfig.contacts.github?.url,
    siteConfig.contacts.linkedin?.url,
    siteConfig.contacts.instagram?.url,
    siteConfig.contacts.tiktokOffice?.url,
  ].filter(Boolean)

export default siteConfig
