/**
 * Sumber Data Terpusat Portofolio Reski Setiawan
 * 
 * Informasi disajikan dengan sudut pandang orang pertama ("saya"),
 * ramah, percaya diri, jujur, dan faktual sesuai data riil.
 */

// DATA TENTANG SAYA (Sudut pandang orang pertama)
export const aboutData = {
  name: 'Reski Setiawan',
  role: 'Software Developer & Web Developer',
  location: 'Jawa Barat, Indonesia',
  p1: 'Halo, saya Reski Setiawan, Software Developer dan Web Developer asal Majalengka, Jawa Barat. Saya mengembangkan aplikasi Android OmniSphere, AURA GLOBAL Web Studio, LifeHub AI, dan eksperimen perangkat keras AI ALEKSA.',
  p2: 'Fokus utama saya adalah rekayasa web modern, aplikasi Android Flutter, sistem tertanam ESP32-S3, dan fondasi keamanan siber. Sebagai latar belakang pendukung, saya merupakan Siswa SMKN 1 Talaga — RPL.',
  currentFocus: [
    'Pengembangan aplikasi Android OmniSphere (Flutter) dan antarmuka web modern',
    'Pengembangan dan pemeliharaan platform mandiri LifeHub AI serta AURA GLOBAL Web Studio',
    'Eksperimen perangkat keras AI ALEKSA (ESP32-S3) dan riset multi-agent NEXUS AI OFFICE',
    'Memperkuat fondasi teknis di bidang web, AI, dan keamanan siber (Siswa SMKN 1 Talaga — RPL)',
  ],
}

// TECH STACK (Teknologi yang dipakai dan dipelajari, keterangan netral 3-6 kata)
export const techStackData = [
  // Web (Frontend)
  { name: 'HTML5', category: 'Web (Frontend)', role: 'Struktur semantik standar web' },
  { name: 'CSS', category: 'Web (Frontend)', role: 'Styling dan tata letak antarmuka' },
  { name: 'JavaScript', category: 'Web (Frontend)', role: 'Logika dan interaktivitas web' },
  { name: 'React', category: 'Web (Frontend)', role: 'Komponen antarmuka pengguna interaktif' },
  { name: 'Vite', category: 'Web (Frontend)', role: 'Tool bundling dan server pengembangan' },
  { name: 'Tailwind CSS', category: 'Web (Frontend)', role: 'Utilitas styling antarmuka responsif' },

  // Backend
  { name: 'PHP', category: 'Backend', role: 'Pemrograman sisi server web' },
  { name: 'Laravel', category: 'Backend', role: 'Framework pengembangan aplikasi web' },
  { name: 'Supabase', category: 'Backend', role: 'Autentikasi dan basis data terkelola' },

  // Platform
  { name: 'PWA', category: 'Platform', role: 'Aplikasi web progresif lintas perangkat' },

  // Robotics & Eksplorasi
  { name: 'C++', category: 'Robotics & Eksplorasi', role: 'Pemrograman mikrokontroler dan sistem tertanam' },
  { name: 'Python', category: 'Robotics & Eksplorasi', role: 'Eksplorasi skrip dan pengolahan data' },
]

// 4 LAYANAN WEB REKAYASA & PENGEMBANGAN
export const servicesData = [
  {
    id: 1,
    slug: 'website-bisnis-umkm',
    tag: '01',
    title: 'Website Profil Bisnis & Portfolio',
    shortDesc:
      'Membangun website profil dan landing page yang cepat dimuat, responsif di ponsel, serta terstruktur secara semantik untuk memperkenalkan bisnis kepada calon klien.',
    clientBenefit:
      'Bisnis atau profil Anda memiliki kehadiran online profesional yang teratur dan memudahkan calon klien menemukan informasi resmi.',
    summary:
      'Layanan rekayasa website yang saya hadirkan melalui portofolio ini dan inisiatif AURA GLOBAL Web Studio untuk membantu UMKM, usaha lokal, organisasi, dan profesional membangun kehadiran digital kredibel dengan kode bersih serta performa ringan.',
    provenRole:
      'Saya merancang tata letak antarmuka, menulis kode semantik HTML/CSS/JS dan React/Vite, serta mengoptimalkan performa muat halaman di berbagai perangkat.',
    suitableFor: [
      'Pelaku UMKM dan bisnis lokal yang membutuhkan profil usaha resmi di Google',
      'Profesional, kreator, atau freelancer yang memerlukan portofolio terstruktur',
      'Lembaga, komunitas, atau penyedia jasa yang ingin mempermudah kontak calon klien via WhatsApp atau email',
    ],
    workflow: [
      'Diskusi tujuan website, profil usaha, daftar layanan, dan bahan konten (teks & foto)',
      'Penyusunan struktur halaman (wireframe) serta desain antarmuka responsif mobile-first',
      'Implementasi kode bersih (HTML5/React, Tailwind CSS), optimasi gambar WebP, dan metadata SEO dasar',
      'Pengujian tampilan di ponsel dan desktop, publikasi domain/hosting, serta serah terima akses',
    ],
    deliverables: [
      'Website profil bisnis atau landing page responsif (mobile, tablet, desktop)',
      'Tombol aksi kontak langsung (WhatsApp / email) dan tautan profil resmi usaha',
      'Konfigurasi meta title, meta description, Open Graph, sitemap.xml, dan robots.txt dasar',
      'Kode sumber rapi dan panduan singkat pembaruan konten',
    ],
    relatedLinks: [
      { label: 'Contoh Implementasi: AURA GLOBAL Web Studio', to: '/proyek/aura-global' },
      { label: 'Lihat Semua Layanan Web', to: '/layanan' },
    ],
    scope: [
      'Pembuatan landing page profil bisnis atau portfolio representatif',
      'Desain responsif yang optimal diakses dari ponsel maupun desktop',
      'Penyusunan struktur semantik standar W3C yang siap dibaca mesin pencari',
      'Aset visual ringan demi kecepatan akses di jaringan seluler',
    ],
    tech: ['React', 'Vite', 'HTML5', 'Tailwind CSS', 'JavaScript', 'Semantic SEO'],
    status: 'Layanan Rekayasa Web',
  },
  {
    id: 2,
    slug: 'redesain-kustomisasi-web',
    tag: '02',
    title: 'Redesain & Modernisasi Tampilan Web',
    shortDesc:
      'Menata ulang antarmuka website lama agar lebih modern, rapi, dan mudah dibaca pengunjung guna meningkatkan kenyamanan pengguna.',
    clientBenefit:
      'Tampilan website menjadi lebih segar dan terstruktur, mengurangi kesan usang dan mempermudah pengunjung membaca informasi.',
    summary:
      'Penyempurnaan tampilan antarmuka visual website yang saya kerjakan agar hierarki informasi lebih teratur, kontras terbaca jelas, dan responsif di layar ponsel tanpa mengorbankan isi maupun struktur URL penting yang sudah ada.',
    provenRole:
      'Saya menyesuaikan tipografi, memperbaiki tata letak grid dan kartu, menata palet warna kontras, serta membersihkan elemen visual yang membingungkan.',
    suitableFor: [
      'Pemilik website usaha lama yang tampilannya kurang rapi di layar ponsel',
      'Website bisnis yang teks dan tombol aksinya sulit dibaca atau berantakan',
      'Pengembang atau pemilik situs yang ingin mempercepat pemuatan halaman dengan aset gambar ringan',
    ],
    workflow: [
      'Audit tampilan website saat ini pada layar mobile dan desktop untuk mencatat masalah keterbacaan',
      'Penataan ulang hierarki tipografi, spasi, kontras warna, dan struktur navigasi',
      'Implementasi CSS modern/Tailwind CSS, optimasi gambar WebP, serta perapian komponen berulang',
      'Uji ulang lintas viewport (mobile, tablet, desktop) untuk memastikan tidak ada elemen terpotong atau overflow',
    ],
    deliverables: [
      'Antarmuka halaman yang lebih bersih, modern, dan konsisten di seluruh ukuran layar',
      'Perbaikan navigasi dan posisi tombol ajakan aksi (CTA) agar lebih mudah ditemukan',
      'Optimasi ukuran gambar dan perapian CSS/HTML tanpa merusak tautan yang sudah terindeks',
      'Catatan ringkas bagian yang diperbarui',
    ],
    relatedLinks: [
      { label: 'Studi Visual: AURA GLOBAL Web Studio', to: '/proyek/aura-global' },
      { label: 'Katalog Karya & Antarmuka', to: '/proyek' },
    ],
    scope: [
      'Perbaikan hierarki tipografi dan keterbacaan teks',
      'Penyesuaian tata letak grid dan kontainer komponen',
      'Penyelarasan palet warna sesuai identitas brand',
      'Pengujian kenyamanan tampilan di berbagai resolusi layar',
    ],
    tech: ['CSS3', 'Tailwind CSS', 'React', 'Responsive Layout'],
    status: 'Layanan Frontend & UI',
  },
  {
    id: 3,
    slug: 'seo-teknis-metadata-lokal',
    tag: '03',
    title: 'Struktur Semantik & Optimasi SEO Dasar',
    shortDesc:
      'Menyusun struktur data semantik dan metadata dasar agar informasi nama dan bidang usaha Anda mudah diindeks secara tepat oleh mesin pencari.',
    clientBenefit:
      'Membantu mesin pencari mengidentifikasi struktur informasi halaman bisnis Anda dengan lebih akurat.',
    summary:
      'Penerapan fondasi struktur web semantik dan SEO teknis dasar untuk memastikan mesin pencari dapat merayapi halaman secara bersih, memahami identitas bisnis, serta menghindari kesalahan umum seperti canonical ganda, Soft-404, atau gambar tanpa atribut deskriptif.',
    provenRole:
      'Saya mengonfigurasi metadata judul dan deskripsi unik, Open Graph, canonical URL, Schema.org JSON-LD, sitemap XML, dan static prerendering pada proyek web modern.',
    suitableFor: [
      'Website bisnis atau portofolio berbasis React/Vite/HTML yang sulit terbaca atau belum terindeks rapi di Google',
      'Pemilik situs yang ingin merapikan struktur heading, canonical, sitemap.xml, dan robots.txt',
      'Usaha lokal yang ingin menampilkan informasi profil usaha secara konsisten di hasil pencarian',
    ],
    workflow: [
      'Pemeriksaan kondisi awal: status HTTP, canonical, meta robots, heading (H1–H3), sitemap, dan JSON-LD',
      'Perbaikan metadata unik per halaman, struktur HTML semantik, dan penyesuaian alt text gambar',
      'Pemasangan Schema.org JSON-LD yang faktual sesuai isi halaman serta pembaruan sitemap.xml dan robots.txt',
      'Verifikasi hasil build serta panduan pengecekan ulang di Google Search Console dan Rich Results Test',
    ],
    deliverables: [
      'Konfigurasi title, meta description, canonical, dan Open Graph konsisten di tiap halaman',
      'Structured data Schema.org JSON-LD tervalidasi tanpa duplikasi',
      'Berkas sitemap.xml dan robots.txt bersih sesuai rute publik aktif',
      'Daftar langkah verifikasi manual pada Google Search Console',
    ],
    relatedLinks: [
      { label: 'Artikel Teknis: SEO Teknis & Knowledge Graph', to: '/blog/optimasi-seo-teknis-google-ai-overviews' },
      { label: 'Contoh Implementasi: AURA GLOBAL Web Studio', to: '/proyek/aura-global' },
    ],
    scope: [
      'Penyusunan metadata judul, deskripsi, dan Open Graph per halaman',
      'Penerapan hierarki heading semantik (H1, H2, H3) yang tepat',
      'Pembuatan struktur sitemap.xml dan robots.txt',
      'Pemeriksaan standar performa muat halaman dasar',
    ],
    tech: ['Technical SEO', 'Schema.org JSON-LD', 'HTML5 Semantik', 'Core Web Vitals'],
    status: 'Layanan Optimasi SEO',
  },
  {
    id: 4,
    slug: 'katalog-produk-menu-digital',
    tag: '04',
    title: 'Katalog Produk & Tampilan Menu Digital',
    shortDesc:
      'Menyusun tampilan etalase produk atau daftar menu yang ringkas dan teratur untuk menampilkan daftar barang atau layanan usaha.',
    clientBenefit:
      'Memudahkan pengunjung melihat rincian produk atau layanan yang ditawarkan secara langsung tanpa alur yang rumit.',
    summary:
      'Pembuatan tampilan etalase produk atau menu digital ringan berbasis web agar pelanggan dapat melihat foto, kategori, deskripsi, serta menghubungi pemilik usaha langsung dari ponsel tanpa harus mengunduh aplikasi tambahan.',
    provenRole:
      'Saya membangun kartu etalase produk, filter kategori barang/menu, kompresi gambar WebP, dan tombol pemesanan langsung menuju WhatsApp usaha.',
    suitableFor: [
      'Usaha kuliner, kafe, atau katering yang membutuhkan menu digital cepat dibuka lewat QR code atau tautan bio',
      'Toko lokal dan UMKM yang ingin memajang katalog barang/paket layanan secara rapi',
      'Penjual yang menerima pesanan langsung lewat WhatsApp tanpa perlu sistem checkout rumit',
    ],
    workflow: [
      'Pengumpulan daftar produk/menu, kategori, harga (jika ditampilkan), dan foto asli produk',
      'Penyusunan tata letak kartu katalog dan filter kategori yang nyaman digulir di layar ponsel',
      'Optimasi foto produk ke format WebP agar hemat kuota dan cepat terbuka',
      'Integrasi tombol tanya/pesan langsung ke WhatsApp serta pengujian di perangkat mobile',
    ],
    deliverables: [
      'Halaman katalog produk atau menu digital responsif dengan navigasi kategori',
      'Kartu produk rapi memuat foto teroptimasi, nama item, deskripsi singkat, dan detail paket/harga',
      'Tautan langsung ke WhatsApp usaha untuk mempercepat komunikasi calon pembeli',
      'Struktur data katalog yang mudah ditambah atau diperbarui saat daftar produk berubah',
    ],
    relatedLinks: [
      { label: 'Inisiatif Web Studio: AURA GLOBAL Web Studio', to: '/proyek/aura-global' },
      { label: 'Lihat Layanan Website Profil Bisnis', to: '/layanan/website-bisnis-umkm' },
    ],
    scope: [
      'Etalase produk atau paket layanan dengan rincian foto dan deskripsi',
      'Navigasi kategori yang ringkas dan mudah dipahami',
      'Struktur tata letak ringan tanpa dependensi yang memperlambat akses',
    ],
    tech: ['React', 'JavaScript', 'HTML5', 'Tailwind CSS'],
    status: 'Layanan Pengembangan Aplikasi',
  },
]

// PENGALAMAN (Sudut pandang orang pertama)
export const experienceData = [
  {
    id: 1,
    slug: 'aura-global',
    institution: 'AURA GLOBAL Web Studio',
    role: 'Inisiatif Web Studio',
    status: 'Bisnis Aktif',
    tag: '01',
    oneLiner:
      'Inisiatif studio pembuatan website profesional yang saya bangun untuk melayani kebutuhan profil usaha dan landing page modern.',
    shortDesc:
      'Inisiatif studio pembuatan website profesional yang saya bangun untuk melayani kebutuhan profil usaha dan landing page modern.',
    summary:
      'AURA GLOBAL Web Studio adalah inisiatif mandiri yang saya jalankan untuk membantu bisnis lokal, UMKM, dan personal branding membangun website profesional berkinerja tinggi.',
    provenRole:
      'Saya merancang arsitektur website, menyusun strategi SEO teknis lokal, dan mengoptimalkan performa halaman hingga mencapai skor PageSpeed optimal.',
    scope: [
      'Pengembangan website responsif dengan React, Tailwind CSS, dan Vite',
      'Optimasi SEO teknis, metadata Schema.org, dan integrasi Google Maps/Search Console',
      'Pembuatan desain antarmuka modern yang disesuaikan dengan identitas usaha',
    ],
    tech: ['React', 'Tailwind CSS', 'Vite', 'Technical SEO'],
    link: 'https://auraglobal.my.id/',
    hasExternalLink: true,
  },
  {
    id: 2,
    slug: 'lifehub-ai',
    institution: 'LifeHub AI',
    role: 'Pengembang Aplikasi Web',
    status: 'Platform Live',
    tag: '02',
    oneLiner:
      'Saya merancang antarmuka workspace produktivitas terintegrasi dengan fitur manajemen tugas, catatan, dan mode tamu.',
    shortDesc:
      'Saya merancang antarmuka workspace produktivitas terintegrasi dengan fitur manajemen tugas, catatan, dan mode tamu.',
    summary:
      'LifeHub AI adalah platform ruang kerja produktivitas pribadi yang saya kembangkan untuk menyatukan pencatatan tugas, keuangan, dan catatan dalam satu antarmuka web.',
    provenRole:
      'Saya merancang antarmuka dashboard, mengintegrasikan alur autentikasi Supabase dan akses mode tamu (guest mode), serta mengonfigurasi kapabilitas PWA.',
    scope: [
      'Pengembangan antarmuka dashboard workspace interaktif',
      'Penerapan autentikasi Supabase dan mode tamu tanpa login',
      'Konfigurasi Progressive Web App (PWA) untuk instalasi perangkat',
    ],
    tech: ['JavaScript', 'Tailwind CSS', 'Supabase Auth', 'PWA'],
    link: 'https://lifehub-ai.my.id/',
    hasExternalLink: true,
  },
  {
    id: 3,
    slug: 'nexus-ai-office',
    institution: 'NEXUS AI OFFICE',
    role: 'Pengembang & Arsitek Sistem AI',
    status: 'Dalam Pengembangan (20+ Fitur)',
    tag: '03',
    oneLiner:
      'Platform ruang kerja multi-agent AI yang sedang aktif dikembangkan dengan peta jalan 20+ fitur otomatisasi alur kerja cerdas.',
    shortDesc:
      'Platform ruang kerja multi-agent AI yang sedang aktif dikembangkan dengan peta jalan 20+ fitur otomatisasi alur kerja cerdas.',
    summary:
      'NEXUS AI OFFICE adalah inisiatif platform cerdas yang sedang dalam tahap pengembangan aktif oleh saya. Dirancang untuk menghadirkan lebih dari 20 fitur fungsional yang memungkinkan multi-agent AI berkoordinasi dalam menyelesaikan riset, koding, dan manajemen konteks.',
    provenRole:
      'Saya merancang arsitektur koordinasi multi-agent, memetakan spesifikasi 20+ fitur produktivitas, serta membangun prototipe antarmuka workspace terpadu.',
    scope: [
      'Penyusunan arsitektur koordinasi multi-agent dan shared context pool',
      'Perencanaan roadmap 20+ fitur otomatisasi tugas dan produktivitas terintegrasi',
      'Pengembangan prototipe antarmuka visual dashboard interaktif',
    ],
    tech: ['Arsitektur Sistem Cerdas', 'JavaScript', 'Vite', 'Tailwind CSS'],
    link: null,
    hasExternalLink: false,
  },
]

// PENDIDIKAN (Konteks pendukung singkat — SMKN 1 Talaga — RPL)
export const educationData = {
  institution: 'SMKN 1 Talaga',
  program: 'Rekayasa Perangkat Lunak (RPL)',
  degree: 'Siswa SMKN 1 Talaga — RPL',
  period: 'SMKN 1 Talaga — Rekayasa Perangkat Lunak',
  location: 'Majalengka, Jawa Barat, Indonesia',
  oneLiner:
    'Siswa SMKN 1 Talaga — RPL (Rekayasa Perangkat Lunak) yang memadukan fondasi kejuruan dengan praktik pengembangan perangkat lunak mandiri.',
  shortDesc:
    'Siswa SMKN 1 Talaga — RPL (Rekayasa Perangkat Lunak) dengan fokus pada praktik pengembangan web, aplikasi Android, dan perangkat keras tertanam.',
  detail:
    'Saya menempuh pendidikan kejuruan di SMKN 1 Talaga — Rekayasa Perangkat Lunak (RPL), Jawa Barat, sambil aktif membangun proyek perangkat lunak nyata.',
  summary:
    'Saya menempuh pendidikan kejuruan di SMKN 1 Talaga — Rekayasa Perangkat Lunak (RPL), Jawa Barat, sambil aktif membangun proyek perangkat lunak nyata.',
  badge: 'PENDIDIKAN KEJURUAN',
  status: 'Siswa SMKN 1 Talaga — RPL',
  provenRole:
    'Memadukan fondasi algoritma, basis data, dan pemrograman web dari kurikulum RPL dengan pengembangan produk nyata.',
  scope: [
    'Fondasi logika pemrograman dan algoritma komputer',
    'Pemrograman web dasar (HTML, CSS, JavaScript)',
    'Konsep dasar struktur data dan basis data relasional',
  ],
  tech: ['Pemrograman Dasar', 'HTML/CSS/JS', 'Algoritma'],
}

// KARYA & PROYEK PILIHAN
export const projectsData = [
  {
    id: 1,
    slug: 'omnisphere',
    tag: '01',
    category: 'Aplikasi Android',
    categoryEn: 'Android App',
    badge: 'UNGGULAN',
    badgeEn: 'FEATURED',
    featured: true,
    isFeaturedHero: true,
    title: 'OmniSphere',
    titleEn: 'OmniSphere',
    oneLiner:
      'Aplikasi pemutar musik Android berbasis Flutter dengan lirik sinkron, antarmuka Liquid Glass, dan studio poster musik.',
    oneLinerEn:
      'Flutter-based Android music player app with synced lyrics, a Liquid Glass interface, and a music poster studio.',
    shortDesc:
      'Aplikasi pemutar musik Android berbasis Flutter dengan lirik sinkron, antarmuka Liquid Glass, dan studio poster musik.',
    shortDescEn:
      'Flutter-based Android music player app with synced lyrics, a Liquid Glass interface, and a music poster studio.',
    summary:
      'OmniSphere adalah aplikasi pemutar musik Android berbasis Flutter yang saya kembangkan secara mandiri dengan fokus pada kelancaran perpindahan lagu, sampul album tajam, lirik sinkron otomatis, tampilan Liquid Glass, dan fitur kreatif Studio Poster Musik.',
    summaryEn:
      'OmniSphere is a Flutter-based Android music player app I independently engineered with a focus on instant track switching, sharp album artwork, automatic synced lyrics, a Liquid Glass interface, and a creative Music Poster Studio.',
    provenRole:
      'Solo Developer — merancang antarmuka Flutter, arsitektur pemutar audio (just_audio & Media3), sistem lirik multi-sumber, Studio Poster Musik, serta integrasi modul native Android (Kotlin/Java).',
    provenRoleEn:
      'Solo Developer — designed the Flutter interface, audio playback architecture (just_audio & Media3), multi-source lyrics engine, Music Poster Studio, and native Android (Kotlin/Java) integrations.',
    features: [
      'Pemutar musik Android dengan perpindahan lagu cepat, prefetch antrean, dan latar adaptif warna sampul',
      'Lirik karaoke sinkron otomatis dari berbagai sumber publik gratis beserta tampilan lirik layar kunci',
      'Antarmuka Liquid Glass transparan dengan dock melayang, mini player geser, dan mode hemat daya',
      'Studio Poster Musik untuk membuat kartu lagu di atas foto, video, atau Foto Live (Motion Photo)',
      'Statistik Jejak Dengarmu, streak harian, serta Kilas Balik (Recap) bulanan dan tahunan',
      'Ekualiser 5-band, unduhan audio offline, dan widget layar beranda Android dalam 4 ukuran',
    ],
    featuresEn: [
      'Android music player with instant track switching, queue prefetching, and cover-adaptive backdrops',
      'Automatic synced karaoke lyrics from multiple free public sources plus lock-screen lyrics support',
      'Translucent Liquid Glass UI with a floating dock, swipeable mini player, and power-saver mode',
      'Music Poster Studio to compose song cards over photos, videos, or Live Photos (Motion Photo)',
      'Listening stats, daily streak tracking, and monthly/yearly Recap summaries',
      '5-band equalizer, offline audio downloads, and 4 native Android home screen widget sizes',
    ],
    scope: [
      'Pengembangan antarmuka dan navigasi Flutter berkinerja halus untuk perangkat Android',
      'Integrasi pemutar audio background just_audio/Media3, ekualiser 5-band, dan unduhan offline',
      'Pengembangan sistem lirik sinkron otomatis, Studio Poster Musik, serta widget native Android',
    ],
    scopeEn: [
      'Smooth Flutter UI and tab navigation engineering optimized for Android devices',
      'Background audio playback via just_audio/Media3, 5-band equalizer, and offline downloads',
      'Automatic synced lyrics engine, Music Poster Studio, and native Android home widgets',
    ],
    status: 'Real Project · Android',
    statusEn: 'Real Project · Android',
    tags: ['Flutter', 'Android', 'Musik', 'Real Project'],
    tagsEn: ['Flutter', 'Android', 'Music', 'Real Project'],
    tech: 'Flutter · Dart · Android (Kotlin/Java) · just_audio · Media3',
    techList: ['Flutter', 'Dart', 'Android (Kotlin/Java)', 'just_audio', 'Media3'],
    link: null,
    hasExternalLink: false,
    image: '/images/projects/omnisphere-home.webp',
    imageJpg: '/images/projects/omnisphere-home.jpg',
    imageWidth: 460,
    imageHeight: 1024,
    ogImage: '/images/og/omnisphere-og.png',
    imageAlt: 'Tangkapan layar Beranda aplikasi pemutar musik Android OmniSphere karya Reski Setiawan',
    imageAltEn: 'Home screen screenshot of OmniSphere Android music player built by Reski Setiawan',
    mediaStyle: 'mobile',
    schemaType: 'SoftwareApplication',
    operatingSystem: 'Android',
    applicationCategory: 'MultimediaApplication',
    isConcept: false,
  },
  {
    id: 2,
    slug: 'aura-global',
    tag: '02',
    category: 'Website Agensi & Portofolio',
    categoryEn: 'Agency & Portfolio Web',
    badge: 'Real Project',
    badgeEn: 'Real Project',
    featured: true,
    title: 'AURA GLOBAL Web Studio',
    titleEn: 'AURA GLOBAL Web Studio',
    oneLiner:
      'Platform web studio modern untuk layanan pembuatan website bisnis, UMKM, dan profil profesional dengan performa optimal.',
    oneLinerEn:
      'Modern web studio platform delivering fast, responsive business websites, SME landing pages, and professional profiles.',
    shortDesc:
      'Platform web studio modern untuk layanan pembuatan website bisnis, UMKM, dan profil profesional dengan performa optimal.',
    shortDescEn:
      'Modern web studio platform delivering fast, responsive business websites, SME landing pages, and professional profiles.',
    summary:
      'AURA GLOBAL Web Studio adalah showcase layanan digital dan website agensi yang saya rancang dengan standar performa modern, tipografi bersih, dan arsitektur responsif.',
    summaryEn:
      'AURA GLOBAL Web Studio is a digital service showcase and agency website I engineered with modern web performance standards, clean typography, and responsive architecture.',
    provenRole:
      'Saya merancang seluruh antarmuka web, menerapkan optimasi performa gambar WebP, menyusun struktur data terstruktur Schema.org, dan mengintegrasikan form pemesanan.',
    provenRoleEn:
      'I designed the full web interface, implemented WebP image performance optimization, structured Schema.org metadata, and integrated client inquiry flows.',
    scope: [
      'Perancangan antarmuka agensi digital yang responsif dan elegan',
      'Optimasi performa muat halaman dengan skor Google PageSpeed 95+',
      'Penerapan metadata Open Graph dan Schema.org untuk indexing optimal',
    ],
    scopeEn: [
      'Responsive and clean digital agency interface design',
      'Page load optimization achieving 95+ Google PageSpeed scores',
      'Open Graph and Schema.org structured metadata for search indexing',
    ],
    status: 'Platform Live',
    statusEn: 'Live Platform',
    tech: 'React · Tailwind CSS · Vite · SEO Metadata',
    techList: ['React', 'Tailwind CSS', 'Vite', 'SEO Metadata', 'PWA Ready'],
    link: 'https://auraglobal.my.id/',
    hasExternalLink: true,
    image: '/images/projects/aura-global.webp',
    imageJpg: '/images/projects/aura-global.jpg',
    imageWidth: 1440,
    imageHeight: 900,
    ogImage: '/images/projects/aura-global.jpg',
    imageAlt: 'Tangkapan layar beranda AURA GLOBAL Web Studio karya Reski Setiawan',
    imageAltEn: 'Homepage screenshot of AURA GLOBAL Web Studio by Reski Setiawan',
    mediaStyle: 'browser',
    schemaType: 'WebApplication',
    operatingSystem: 'Web Browser',
    applicationCategory: 'BusinessApplication',
    isConcept: false,
  },
  {
    id: 3,
    slug: 'lifehub-ai',
    tag: '03',
    category: 'Produk',
    categoryEn: 'Product',
    badge: 'Real Project',
    badgeEn: 'Real Project',
    featured: true,
    title: 'LifeHub AI Workspace',
    titleEn: 'LifeHub AI Workspace',
    oneLiner:
      'Platform ruang kerja pribadi yang menyatukan pencatatan keuangan, manajemen tugas, dan catatan dengan dukungan PWA.',
    oneLinerEn:
      'Personal productivity workspace unifying task management, finance tracking, and notes with guest mode and PWA support.',
    shortDesc:
      'Platform ruang kerja pribadi yang menyatukan pencatatan keuangan, manajemen tugas, dan catatan dengan dukungan PWA.',
    shortDescEn:
      'Personal productivity workspace unifying task management, finance tracking, and notes with guest mode and PWA support.',
    summary:
      'LifeHub AI saya bangun untuk menyatukan kebutuhan produktivitas harian dalam satu antarmuka terpadu. Pengguna dapat mengelola aktivitas tugas, catatan, serta mengakses aplikasi melalui browser maupun mode PWA.',
    summaryEn:
      'I built LifeHub AI to unify daily productivity tools in one clean interface, enabling users to manage tasks, finances, and notes from a browser or installed PWA.',
    provenRole:
      'Saya membangun antarmuka dashboard, mengintegrasikan alur autentikasi Supabase dan akses mode tamu (guest mode), serta memastikan responsivitas seluler.',
    provenRoleEn:
      'I built the modular dashboard UI, integrated Supabase authentication alongside instant guest mode, and optimized mobile responsiveness.',
    scope: [
      'Dashboard terintegrasi untuk produktivitas dan catatan harian',
      'Akses instan mode tamu (guest mode) tanpa login wajib',
      'Dukungan Progressive Web App (PWA) lintas perangkat',
    ],
    scopeEn: [
      'Integrated dashboard for daily tasks, notes, and personal tracking',
      'Instant guest mode access without mandatory sign-up',
      'Cross-device Progressive Web App (PWA) installability',
    ],
    status: 'Platform Live',
    statusEn: 'Live Platform',
    tech: 'JavaScript · Tailwind CSS · Supabase Auth · PWA',
    techList: ['JavaScript', 'Tailwind CSS', 'Supabase Auth', 'PWA', 'Vite'],
    link: 'https://lifehub-ai.my.id/',
    hasExternalLink: true,
    image: '/images/projects/lifehub-ai.webp',
    imageJpg: '/images/projects/lifehub-ai.jpg',
    imageWidth: 1440,
    imageHeight: 900,
    ogImage: '/images/projects/lifehub-ai.jpg',
    imageAlt: 'Tangkapan layar antarmuka dashboard LifeHub AI Workspace karya Reski Setiawan',
    imageAltEn: 'Dashboard interface screenshot of LifeHub AI Workspace by Reski Setiawan',
    mediaStyle: 'browser',
    schemaType: 'SoftwareApplication',
    operatingSystem: 'Web Browser, Progressive Web App',
    applicationCategory: 'ProductivityApplication',
    isConcept: false,
  },
  {
    id: 4,
    slug: 'nexus-ai-office',
    tag: '04',
    category: 'Sistem AI & Multi-Agent',
    categoryEn: 'AI & Multi-Agent System',
    badge: 'Dalam Pengembangan (20+ Fitur)',
    badgeEn: 'In Development (20+ Features)',
    featured: true,
    title: 'NEXUS AI OFFICE',
    titleEn: 'NEXUS AI OFFICE',
    oneLiner:
      'Platform ruang kerja kolaborasi multi-agent AI dalam tahap pengembangan aktif dengan peta jalan 20+ fitur otomatisasi cerdas.',
    oneLinerEn:
      'Multi-agent AI collaborative workspace in active development, designed around a roadmap of 20+ intelligent workflow features.',
    shortDesc:
      'Platform ruang kerja kolaborasi multi-agent AI dalam tahap pengembangan aktif dengan peta jalan 20+ fitur otomatisasi cerdas.',
    shortDescEn:
      'Multi-agent AI collaborative workspace in active development, designed around a roadmap of 20+ intelligent workflow features.',
    summary:
      'NEXUS AI OFFICE adalah proyek platform inovatif yang sedang saya kembangkan secara aktif. Platform ini diproyeksikan menghadirkan lebih dari 20 fitur cerdas yang menyatukan orkestrasi agent otonom, pembagian tugas simultan, dan ruang kerja kolaborasi terpadu.',
    summaryEn:
      'NEXUS AI OFFICE is an active multi-agent workspace exploration designed to coordinate autonomous AI agents across a shared context pool with a roadmap of 20+ productivity workflows.',
    provenRole:
      'Saya merancang spesifikasi sistem multi-node, menyusun arsitektur alur kerja 20+ fitur, dan membangun prototipe antarmuka visual ruang kerja cerdas.',
    provenRoleEn:
      'I designed the multi-node coordination concept, mapped the 20+ feature architecture, and built the visual workspace prototype.',
    scope: [
      'Perancangan sistem orkestrasi multi-agent dan pembagian peran tugas',
      'Roadmap 20+ fitur produktivitas otomatisasi, riset, dan analisis data',
      'Prototipe visual dashboard monitoring konteks kerja multi-node',
    ],
    scopeEn: [
      'Multi-agent orchestration and role-based task delegation architecture',
      'Roadmap of 20+ automation, research, and workflow features',
      'Visual prototype for multi-node shared context monitoring',
    ],
    status: 'Dalam Pengembangan Aktif (20+ Fitur)',
    statusEn: 'In Active Development (20+ Features)',
    tech: 'Arsitektur Multi-Agent · JavaScript · Vite · Tailwind CSS',
    techList: ['Arsitektur Multi-Agent', 'JavaScript', 'Vite', 'Tailwind CSS', 'Sistem 20+ Fitur'],
    link: null,
    hasExternalLink: false,
    image: '/images/projects/nexus-ai-office.webp',
    imageJpg: '/images/projects/nexus-ai-office.jpg',
    imageWidth: 1440,
    imageHeight: 900,
    ogImage: '/images/projects/nexus-ai-office.jpg',
    imageAlt: 'Tangkapan layar antarmuka konsep workspace kolaboratif multi-agent NEXUS AI OFFICE',
    imageAltEn: 'Concept interface screenshot of NEXUS AI OFFICE multi-agent collaborative workspace',
    mediaStyle: 'browser',
    schemaType: 'CreativeWork',
    isConcept: true,
  },
  {
    id: 5,
    slug: 'aleksa-robot-ai',
    tag: '05',
    category: 'Robotika & AI',
    categoryEn: 'Robotics & AI',
    badge: 'Real Project',
    badgeEn: 'Real Project',
    featured: false,
    title: 'ALEKSA, Robot Asisten Suara AI',
    titleEn: 'ALEKSA, AI Voice Assistant Robot',
    oneLiner:
      'Robot asisten suara AI berbasis ESP32-S3 yang berjalan di platform Xiaozhi.',
    oneLinerEn:
      'AI voice assistant robot based on ESP32-S3 running on the Xiaozhi platform.',
    shortDesc:
      'Robot asisten suara AI berbasis ESP32-S3 yang berjalan di platform Xiaozhi.',
    shortDescEn:
      'AI voice assistant robot based on ESP32-S3 running on the Xiaozhi platform.',
    summary:
      'ALEKSA adalah robot asisten suara AI berbasis mikrokontroler ESP32-S3 yang berjalan di platform Xiaozhi.',
    summaryEn:
      'ALEKSA is an AI voice assistant robot powered by the ESP32-S3 microcontroller running on the Xiaozhi platform.',
    provenRole: '',
    provenRoleEn: '',
    features: [],
    featuresEn: [],
    scope: [],
    scopeEn: [],
    status: 'Perangkat Keras AI',
    statusEn: 'AI Hardware',
    tags: ['ESP32-S3', 'Xiaozhi', 'AI', 'Real Project'],
    tagsEn: ['ESP32-S3', 'Xiaozhi', 'AI', 'Real Project'],
    tech: 'ESP32-S3 · Xiaozhi',
    techList: ['ESP32-S3', 'Xiaozhi'],
    link: null,
    hasExternalLink: false,
    image: '/images/projects/aleksa-robot-ai.webp',
    imageJpg: '/images/projects/aleksa-robot-ai.jpg',
    imageWidth: 768,
    imageHeight: 1024,
    ogImage: '/images/og/aleksa-og.png',
    imageAlt: 'Foto asli ALEKSA, robot asisten suara AI berbasis ESP32-S3 yang berjalan di platform Xiaozhi',
    imageAltEn: 'Real photo of ALEKSA, an ESP32-S3 AI voice assistant robot running on the Xiaozhi platform',
    mediaStyle: 'photo',
    schemaType: 'CreativeWork',
    isConcept: false,
  },
]

// 3 AREA FOKUS STUDI (Area belajar, sudut pandang orang pertama)
export const focusAreasData = [
  {
    id: 1,
    slug: 'kecerdasan-buatan-agent',
    tag: 'FOKUS 01',
    status: 'Area Belajar & Riset',
    title: 'Kecerdasan Buatan & Alur Kerja Agent',
    image: '/images/focus/ai-workflows.webp',
    imageAlt: 'Visualisasi riset kecerdasan buatan, machine learning, dan arsitektur alur kerja agent otonom',
    oneLiner:
      'Mempelajari dasar orkestrasi alur kerja multi-agent, ruang kerja kolaboratif AI, dan integrasi asisten cerdas pada aplikasi web serta perangkat keras.',
    shortDesc:
      'Mempelajari dasar orkestrasi alur kerja multi-agent dan integrasi antarmuka model bahasa ke dalam aplikasi web.',
    summary:
      'Eksplorasi teknis yang saya jalankan untuk memahami cara kerja model bahasa, arsitektur multi-agent berbasis shared workspace, serta penerapan fitur asisten AI pada antarmuka web dan perangkat suara.',
    provenRole:
      'Saya mempelajari dan mendokumentasikan prinsip kolaborasi multi-agent, merancang prototipe antarmuka monitoring di NEXUS AI OFFICE, serta menyelesaikan pelatihan dasar AI dan Python.',
    practicalExamples: [
      'Merancang konsep Shared Workspace Context pada NEXUS AI OFFICE untuk memisahkan peran planner, worker, dan auditor dalam satu papan konteks bersama',
      'Membangun antarmuka dashboard produktivitas LifeHub AI yang ringan dan responsif untuk mendukung alur kerja harian',
      'Menguji interaksi suara berbasis AI pada perangkat keras ALEKSA (ESP32-S3 pada platform Xiaozhi)',
    ],
    scope: [
      'Studi kerangka kerja multi-agent (shared workspace, pembagian peran, dan kontrol manusia/human-in-the-loop)',
      'Eksplorasi prompt engineering terstruktur untuk instruksi sistem yang konsisten',
      'Pemahaman integrasi API kecerdasan buatan pada aplikasi web dan skrip Python',
    ],
    relatedProjects: [
      { title: 'NEXUS AI OFFICE (Konsep & Prototipe Multi-Agent)', to: '/proyek/nexus-ai-office' },
      { title: 'LifeHub AI Workspace (Platform Live PWA)', to: '/proyek/lifehub-ai' },
      { title: 'ALEKSA, Robot Asisten Suara AI (ESP32-S3)', to: '/proyek/aleksa-robot-ai' },
    ],
    relatedCertifications: [
      'Belajar Dasar AI — Dicoding Indonesia',
      'IBM Python for Data Science, AI & Development — IBM SkillsBuild / Coursera',
    ],
    relatedArticles: [
      { title: 'NEXUS AI OFFICE: Eksplorasi Konsep Kantor Berbasis AI Agent', to: '/blog/arsitektur-nexus-ai-office-kantor-ai-multi-agent' },
      { title: 'Studi Kasus Teknis LifeHub AI: PWA, Mode Tamu & Supabase', to: '/blog/membangun-lifehub-ai-personal-workspace-pwa' },
    ],
    tech: ['Konsep Multi-Agent', 'Prompt Engineering', 'Python', 'API Integration'],
    topics: [
      'Kerangka kerja kolaborasi multi-agent (shared workspace)',
      'Penyusunan instruksi terstruktur untuk model bahasa',
      'Integrasi antarmuka web dengan layanan cerdas',
    ],
  },
  {
    id: 2,
    slug: 'keamanan-siber-web',
    tag: 'FOKUS 02',
    status: 'Fondasi Teknis & Sertifikasi',
    title: 'Fondasi Keamanan Siber & Aplikasi Web',
    image: '/images/focus/cybersecurity.webp',
    imageAlt: 'Visualisasi keamanan siber, pertahanan jaringan digital, dan perlindungan aplikasi web',
    oneLiner:
      'Mempelajari prinsip keamanan jaringan, pertahanan firewall, mitigasi kerentanan web dasar, dan praktik autentikasi aman.',
    shortDesc:
      'Mempelajari prinsip keamanan web dasar, mitigasi kerentanan umum, dan praktik autentikasi aman.',
    summary:
      'Pembelajaran disiplin keamanan siber dan keamanan aplikasi web yang saya dalami secara terstruktur melalui pelatihan Cisco dan Fortinet untuk memastikan sistem web dan jaringan yang dibangun memiliki fondasi proteksi yang benar.',
    provenRole:
      'Saya menyelesaikan tiga sertifikasi dasar keamanan jaringan dan siber (Fortinet NSE 3, FortiGate 7.6 Operator, dan Cisco Introduction to Cybersecurity) serta menerapkan autentikasi terkelola pada aplikasi web.',
    practicalExamples: [
      'Mempelajari konfigurasi firewall Next-Generation Firewall (NGFW) dan prinsip segmentasi lalu lintas jaringan pada kurikulum FortiGate 7.6',
      'Menerapkan autentikasi terkelola dan pemisahan data per pengguna (Supabase Auth & Row Level Security) pada LifeHub AI',
      'Menjaga kebersihan kode frontend, sanitasi HTML pada static page generator, serta menghindari kebocoran kredensial di repositori publik',
    ],
    scope: [
      'Pemahaman lanskap ancaman siber, pertahanan jaringan, dan dasar operasional firewall FortiGate',
      'Pemahaman risiko kerentanan aplikasi web umum (OWASP dasar seperti XSS dan sanitasi input)',
      'Praktik autentikasi aman, manajemen sesi pengguna, dan konfigurasi header keamanan HTTP dasar',
    ],
    relatedProjects: [
      { title: 'LifeHub AI Workspace (Supabase Auth & Mode Tamu)', to: '/proyek/lifehub-ai' },
      { title: 'AURA GLOBAL Web Studio', to: '/proyek/aura-global' },
    ],
    relatedCertifications: [
      'NSE 3 Certified in Cybersecurity — Fortinet Training Institute',
      'FortiGate 7.6 Operator Self-Paced — Fortinet Training Institute',
      'Introduction to Cybersecurity — Cisco Networking Academy',
    ],
    relatedArticles: [
      { title: 'Dari Arduino & ESP ke Software Engineering & Keamanan Siber', to: '/blog/dari-arduino-ke-software-engineering-iot-cybersecurity' },
      { title: 'SEO Teknis dan Knowledge Graph untuk Web Modern', to: '/blog/optimasi-seo-teknis-google-ai-overviews' },
    ],
    tech: ['FortiGate 7.6', 'Network Security', 'Supabase Auth', 'OWASP Concepts'],
    topics: [
      'Pemahaman kerentanan web dasar (OWASP Top 10 dasar)',
      'Praktik autentikasi aman dan proteksi rute',
      'Prinsip keamanan header HTTP dan transmisi data',
    ],
  },
  {
    id: 3,
    slug: 'robotika-sistem-tertanam',
    tag: 'FOKUS 03',
    status: 'Eksperimen Perangkat Keras',
    title: 'Robotika & Antarmuka Perangkat Keras',
    image: '/images/focus/robotics-hardware.webp',
    imageAlt: 'Visualisasi perangkat keras mikrokontroler Arduino, sensor elektronik, dan sistem tertanam',
    oneLiner:
      'Mengeksplorasi mikrokontroler Arduino dan ESP32-S3, rangkaian sensor elektronik, serta eksperimen robot asisten suara AI.',
    shortDesc:
      'Mempelajari dasar logika mikrokontroler, pembacaan sensor, dan visualisasi data ke antarmuka web.',
    summary:
      'Bidang eksplorasi perangkat keras yang menjadi titik awal ketertarikan saya pada dunia pemrograman: menghubungkan kode C++ dan komunikasi jaringan dengan modul mikrokontroler fisik, layar TFT, serta asisten suara berbasis ESP32-S3.',
    provenRole:
      'Saya bereksperimen dengan papan Arduino Uno, modul Wi-Fi ESP8266/ESP32, serta merakit dan menjalankan robot asisten suara AI ALEKSA berbasis ESP32-S3 pada platform Xiaozhi.',
    practicalExamples: [
      'Merakit dan mengoperasikan ALEKSA, robot asisten suara AI berbasis mikrokontroler ESP32-S3 dengan layar TFT yang berjalan di platform Xiaozhi',
      'Memprogram logika input-output digital dan analog dasar menggunakan C++ pada papan mikrokontroler Arduino',
      'Menghubungkan modul ESP ke jaringan Wi-Fi lokal untuk memahami keterkaitan antara perangkat keras tertanam dan keamanan jaringan',
    ],
    scope: [
      'Pemrograman dasar mikrokontroler Arduino dan modul ESP (ESP8266 / ESP32 / ESP32-S3)',
      'Pengkabelan rangkaian breadboard, layar display, mikrofon/audio, dan sensor elektronik sederhana',
      'Pemahaman efisiensi memori terbatas serta integrasi perangkat keras dengan layanan AI berbasis suara',
    ],
    relatedProjects: [
      { title: 'ALEKSA, Robot Asisten Suara AI (ESP32-S3 & Xiaozhi)', to: '/proyek/aleksa-robot-ai' },
      { title: 'Katalog Karya & Proyek Digital', to: '/proyek' },
    ],
    relatedCertifications: [
      'Python 3 Tutorial Course — SoloLearn',
      'Introduction to Cybersecurity — Cisco Networking Academy',
    ],
    relatedArticles: [
      { title: 'Dari Arduino & ESP ke Software Engineering & Keamanan Siber', to: '/blog/dari-arduino-ke-software-engineering-iot-cybersecurity' },
    ],
    tech: ['ESP32-S3', 'Xiaozhi', 'Arduino', 'C++', 'Elektronika Dasar'],
    topics: [
      'Logika pemrosesan dasar pada mikrokontroler',
      'Pembacaan sensor dan komunikasi data serial',
      'Integrasi perangkat keras ESP32-S3 dengan asisten suara AI',
    ],
  },
]
