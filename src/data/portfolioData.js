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
  p1: 'Saya Reski Setiawan, Software Developer dan Web Developer dari Majalengka, Jawa Barat. Saya mengembangkan aplikasi pemutar musik Android OmniSphere, AURA GLOBAL Web Studio, LifeHub AI, dan robot asisten suara AI ALEKSA.',
  p2: 'Fokus kerja saya berada pada pengembangan web, aplikasi Android dengan Flutter dan modul native Kotlin/Rust, sistem tertanam ESP32-S3, serta dasar keamanan siber. Sebagai latar belakang pendukung, saya merupakan Siswa SMKN 1 Talaga — Rekayasa Perangkat Lunak.',
  currentFocus: [
    'Pengembangan aplikasi Android OmniSphere (Flutter, Kotlin/Media3, dan Rust Audio DSP)',
    'Pengelolaan platform mandiri LifeHub AI serta layanan pembuatan website AURA GLOBAL Web Studio',
    'Pengembangan hardware & firmware kustom ALEKSA (ESP32-S3 berbasis XiaoZhi) serta riset NEXUS AI OFFICE',
    'Memperdalam praktik rekayasa web, sistem tertanam, dan keamanan siber sebagai Siswa SMKN 1 Talaga — Rekayasa Perangkat Lunak',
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
      'Saya membangun antarmuka React dan Tailwind CSS, menata struktur SEO teknis lokal, dan mengoptimalkan ukuran bundel serta aset gambar WebP.',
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
      'Eksplorasi ruang kerja multi-agent AI untuk membagi tugas riset, koding, dan peninjauan melalui papan konteks bersama.',
    shortDesc:
      'Eksplorasi ruang kerja multi-agent AI untuk membagi tugas riset, koding, dan peninjauan melalui papan konteks bersama.',
    summary:
      'NEXUS AI OFFICE adalah proyek eksplorasi arsitektur ruang kerja multi-agent yang sedang saya kembangkan untuk memetakan koordinasi antar agen AI dalam satu antarmuka pantau.',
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

// PENDIDIKAN (Konteks pendukung singkat — SMKN 1 Talaga — Rekayasa Perangkat Lunak)
export const educationData = {
  institution: 'SMKN 1 Talaga',
  program: 'Rekayasa Perangkat Lunak',
  degree: 'Siswa SMKN 1 Talaga — Rekayasa Perangkat Lunak',
  period: 'SMKN 1 Talaga — Rekayasa Perangkat Lunak',
  location: 'Majalengka, Jawa Barat, Indonesia',
  oneLiner:
    'Siswa SMKN 1 Talaga — Rekayasa Perangkat Lunak yang memadukan fondasi sekolah kejuruan dengan pengembangan aplikasi nyata.',
  shortDesc:
    'Siswa SMKN 1 Talaga — Rekayasa Perangkat Lunak dengan fokus praktik pada web, aplikasi Android, dan perangkat keras tertanam.',
  detail:
    'Saya menempuh pendidikan kejuruan sebagai Siswa SMKN 1 Talaga — Rekayasa Perangkat Lunak di Jawa Barat sambil mengerjakan proyek perangkat lunak mandiri.',
  summary:
    'Saya menempuh pendidikan kejuruan sebagai Siswa SMKN 1 Talaga — Rekayasa Perangkat Lunak di Jawa Barat sambil mengerjakan proyek perangkat lunak mandiri.',
  badge: 'PENDIDIKAN KEJURUAN',
  status: 'Siswa SMKN 1 Talaga — Rekayasa Perangkat Lunak',
  provenRole:
    'Memadukan dasar algoritma, basis data, dan pemrograman web dari jurusan Rekayasa Perangkat Lunak dengan pengerjaan proyek mandiri.',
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
      'Aplikasi pemutar musik Android buatan sendiri dengan antarmuka Flutter, pipeline audio Media3/Kotlin, dan mesin pemrosesan audio DSP berbahasa Rust.',
    oneLinerEn:
      'Independently built Android music player combining a Flutter UI, custom Media3/Kotlin audio pipeline, and an in-process Rust DSP engine.',
    shortDesc:
      'Aplikasi pemutar musik Android buatan sendiri dengan Flutter, Android Media3/Kotlin, Rust Audio DSP (JNI), lirik sinkron, Liquid Glass, dan Studio Poster Musik.',
    shortDescEn:
      'Independently built Android music player with Flutter, Android Media3/Kotlin, Rust Audio DSP (JNI), synced lyrics, Liquid Glass UI, and Music Poster Studio.',
    summary:
      'OmniSphere adalah aplikasi pemutar musik Android yang saya bangun dan uji sendiri (saat ini mencapai versi v1.3.1, build 23). Proyek ini berangkat dari kebutuhan memiliki pemutar musik yang perpindahan lagunya cepat, liriknya tidak mudah meleset, punya kontrol audio lebih dalam daripada efek bawaan Android, serta tetap nyaman dipakai baik untuk streaming maupun koleksi file audio lokal. Ini adalah aplikasi nyata yang sudah dibangun menjadi APK ARM64, diverifikasi lewat tes otomatis, dan direkam langsung pada perangkat Android fisik, bukan sekadar konsep atau mockup antarmuka.',
    summaryEn:
      'OmniSphere is an Android music player I built and tested independently (currently v1.3.1, build 23). It addresses slow track switching, out-of-sync lyrics, and limited stock Android audio controls by uniting streaming and local library playback in one app. It is a working ARM64 Android application verified through automated tests and real-device capture, not a static concept or UI mockup.',
    provenRole:
      'Saya mengerjakan keseluruhan aplikasi secara mandiri: desain antarmuka Flutter dan shader GLSL Liquid Glass, modifikasi fork just_audio_omni untuk menyisipkan AudioProcessor ke Media3/ExoPlayer, jembatan JNI Kotlin-ke-Rust, crate Rust DSP (libomnisphere_dsp.so), modul native Android (Omni Island, widget, segmentasi subjek poster, pemindai media lokal), hingga pengujian otomatis dan pengujian di perangkat fisik.',
    provenRoleEn:
      'Solo developer responsible for the entire stack: Flutter UI and custom GLSL Liquid Glass shaders, a custom just_audio_omni fork injecting an AudioProcessor into Media3/ExoPlayer, the Kotlin-to-Rust JNI bridge, the Rust DSP crate (libomnisphere_dsp.so), native Android services (Omni Island, home widgets, subject segmentation, local media scanner), and automated plus on-device testing.',
    architecture: [
      {
        layer: 'Antarmuka & State (Flutter / Dart)',
        detail:
          'Menangani navigasi 4 tab (Beranda, Cari, Pustaka, Kamu), shader fragment GLSL kustom untuk efek Liquid Glass, sistem token warna terpusat (OmniColorTokens) yang memisahkan mode warna otomatis dari sampul lagu dengan mode preset manual terkunci, serta isolasi pembaruan posisi pemutaran lewat ValueNotifier agar tick audio tidak membangun ulang seluruh pohon widget.',
      },
      {
        layer: 'Pipeline Pemutaran & Integrasi Native Android (Kotlin / Java / Media3)',
        detail:
          'Menggunakan fork lokal just_audio_omni dengan OmniAudioProcessorHook.java agar OmniDspAudioProcessor.kt dapat menyadap aliran PCM 16-bit langsung dari Android Media3/ExoPlayer. Di sisi jaringan dan cache, OmniAudioCacheManager.kt mengelola SimpleCache 512 MB LRU + proxy loopback lokal + prefetch antrean. Modul Kotlin native terpisah juga menangani FloatingIslandService (Omni Island), OmniMusicWidgetProvider, OmniModnetSegmenter, OmniPosterVideoExporter, OmniLocalMediaScanner, OmniAudioTagEditor, dan LockScreenLyricsActivity.',
      },
      {
        layer: 'Mesin Audio DSP Native (Rust + JNI)',
        detail:
          'Crate native/omnisphere_dsp dikompilasi menjadi pustaka libomnisphere_dsp.so (arm64-v8a, 16 KB page-aligned) dan terhubung via jni 0.21.1. Buffer PCM 16-bit diteruskan langsung lewat DirectByteBuffer zero-copy tanpa salin scratch buffer, dengan pengaman std::panic::catch_unwind di setiap fungsi ekspor JNI dan fallback otomatis ke Kotlin bila native DSP tidak aktif. Di dalamnya berjalan Parametric Biquad EQ 10-band, Bauer/Meier binaural crossfeed, pelebaran stereo M/S & Haas delay, soft-clip lookahead limiter, peredam vokal karaoke, FFT 1024-titik 32 pita, serta analisis akor/nada dasar/BPM live.',
      },
    ],
    architectureEn: [
      {
        layer: 'UI & State Layer (Flutter / Dart)',
        detail:
          'Drives the 4-tab layout, custom GLSL fragment shaders for Liquid Glass surfaces, centralized OmniColorTokens separating automatic cover-derived palettes from locked manual presets, and isolated ValueNotifier playback position updates so playback ticks do not rebuild the full widget tree.',
      },
      {
        layer: 'Playback Pipeline & Android Native Integrations (Kotlin / Java / Media3)',
        detail:
          'Uses a local just_audio_omni fork with OmniAudioProcessorHook.java to attach OmniDspAudioProcessor.kt directly to Android Media3/ExoPlayer 16-bit PCM output, paired with OmniAudioCacheManager.kt (512 MB LRU SimpleCache, local loopback proxy, and prefetching). Dedicated Kotlin modules power FloatingIslandService (Omni Island), home widgets, on-device subject segmentation, video poster export, local audio scanning/tag editing, and lock-screen lyrics.',
      },
      {
        layer: 'Native Audio DSP Engine (Rust + JNI)',
        detail:
          'The native/omnisphere_dsp crate compiles to a 16 KB page-aligned arm64-v8a shared library (libomnisphere_dsp.so) bound via jni 0.21.1. Media3 passes 16-bit PCM via a zero-copy DirectByteBuffer fast path guarded by std::panic::catch_unwind across the JNI boundary (with automatic Kotlin fallback). Modules include a 10-band parametric biquad EQ, Bauer/Meier binaural crossfeed, M/S stereo width and Haas delay, soft-clip lookahead limiter, vocal attenuation karaoke mode, 1024-point 32-band FFT, and streaming chord/key/BPM analysis.',
      },
    ],
    features: [
      'Pemutar musik online & pustaka audio lokal dengan cache disk Media3 512 MB, prefetch antrean, pengatur kecepatan/A-B loop, dan editor tag lokal',
      'Equalizer 10-band + Rust JNI DSP in-process (Preamp, kalibrasi AutoEQ headphone/IEM, Haas delay, crossfeed binaural, limiter/soft-clip, mode karaoke) lengkap dengan Signal Path Inspector langsung di layar pemutar',
      'Sinkronisasi lirik multi-sumber dengan validasi artis dan durasi, parser LRC multi-timestamp, penggeser offset manual (+/- detik), lirik layar kunci, dan mode interlinear dua bahasa',
      'Antarmuka Liquid Glass berbasis shader GLSL kustom, mode tema Otomatis (warna sampul) vs Manual terkunci, OLED Ambient Standby, dan Mode Kemudi bebas-pandang',
      'Omni Island (kapsul kontrol melayang native Android), widget layar beranda Android, serta Studio Poster Foto & Video Poster reaktif ketukan berbasis FFT32 Rust',
      'Statistik aktivitas mendengarkan (heatmap 24 jam, streak harian, Recap), sleep timer, alarm musik, smart playlist, dan impor/ekspor playlist (.m3u8/.pls/.csv)',
    ],
    featuresEn: [
      'Online streaming and local audio library playback backed by a 512 MB Media3 disk cache, queue prefetching, speed/A-B loop controls, and local tag editing',
      '10-band equalizer and in-process Rust JNI DSP (preamp, headphone/IEM AutoEQ profiles, Haas delay, binaural crossfeed, soft-clip limiter, karaoke vocal reducer) with a live Signal Path Inspector',
      'Multi-source synced lyrics with artist/duration validation, multi-timestamp LRC parsing, manual time-offset slider, lock-screen lyrics, and dual-language interlinear view',
      'Custom GLSL Liquid Glass interface, Automatic cover-art palette vs locked Manual theme presets, OLED Ambient Standby, and Eyes-Free driving gesture mode',
      'Omni Island native Android floating capsule, home screen widgets, and a 9:16 Music Poster & beat-reactive Video Poster Studio powered by Rust FFT32 envelopes',
      'Listening activity insights (24-hour heatmap, daily streaks, Recap), sleep timer, music alarm, rule-based smart playlists, and .m3u8/.pls/.csv playlist import/export',
    ],
    challenges: [
      'Menjaga pemrosesan audio Rust aman dan ringan di Android: awal integrasi berisiko overhead salin buffer PCM dan crash lintas JNI. Diselesaikan dengan jalur zero-copy DirectByteBuffer dari Media3, guard catch_unwind di seluruh simbol JNI, active-band bitmask pada biquad EQ, dan tabel twiddle FFT pra-hitung sehingga waktu proses benchmark host turun dari 0,3902 ms/buf menjadi 0,1977 ms/buf (10 band aktif).',
      'Mencegah lirik dan sumber audio tertukar: fallback pencarian tanpa validasi sempat memutar audio berbeda atau memuat lirik versi durasi lain. Diselesaikan dengan menambahkan MetadataValidator (skor judul, artis, durasi) serta kunci cache kanonis berbasis ID sumber.',
      'Menghilangkan warna terkunci gelap saat ganti tema dan rebuild berlebih saat lagu berputar: diselesaikan dengan memindahkan seluruh layar ke token tema terpusat OmniColorTokens (mode Automatic vs Manual) dan memisahkan positionNotifier dari state global.',
    ],
    challengesEn: [
      'Keeping Rust audio DSP fast and crash-safe over JNI: solved by passing Media3 PCM through a zero-copy DirectByteBuffer fast path, wrapping every JNI entrypoint in std::panic::catch_unwind with Kotlin fallback, skipping flat 0 dB biquad bands via an active-band bitmask, and precomputing FFT twiddle tables (host benchmark dropped from 0.3902 ms/buf to 0.1977 ms/buf with all 10 bands active).',
      'Preventing mismatched audio fallbacks and out-of-sync lyrics: solved with a strict MetadataValidator checking title, artist, and duration before accepting fallback streams or LRCLIB tracks, plus canonical source-prefixed cache keys.',
      'Eliminating theme inconsistencies and excessive UI rebuilds during playback: solved by migrating screens to centralized OmniColorTokens (Automatic vs Manual modes) and isolating playback ticks inside a dedicated ValueNotifier.',
    ],
    implementationStatus: {
      implemented: [
        'Pemutar online & lokal, Media3 SimpleCache 512 MB, jalur audio zero-copy Media3 -> Kotlin -> Rust JNI DSP (libomnisphere_dsp.so), 10-band EQ, AutoEQ, Signal Path Inspector, lirik sinkron multi-sumber, Studio Poster Foto & Video reaktif, Liquid Glass shader, Omni Island, widget layar beranda, statistik mendengarkan, dan sleep timer.',
      ],
      tested: [
        'Terverifikasi pada build v1.3.1 (build 23): cargo test --release 15/15 lulus, 86 berkas tes Flutter (369/369 kasus) lulus, flutter analyze 0 isu, verifikasi APK arm64-v8a 16 KB page-aligned (zipalign & apksigner), serta perekaman 32 screenshot dan 7 video fungsi nyata pada Vivo Y100 4G (Android 16).',
      ],
      inDevelopment: [
        'Ekspansi fitur lanjutan di branch pengembangan aktif (Sesi Bareng 2.0 yang memerlukan server relay sinkronisasi eksternal, profil audio otomatis per perangkat, dan penyempurnaan editor tag/duplikat lokal).',
      ],
      notFullyTested: [
        'Kompatibilitas lintas berbagai merek, versi Android lama, dan variasi chip audio di luar perangkat uji utama (Vivo Y100 4G) belum diuji secara menyeluruh untuk rilis publik massal.',
      ],
    },
    implementationStatusEn: {
      implemented: [
        'Online and local playback, 512 MB Media3 SimpleCache, zero-copy Media3 -> Kotlin -> Rust JNI DSP pipeline (libomnisphere_dsp.so), 10-band EQ, AutoEQ, Signal Path Inspector, multi-source synced lyrics, Photo & beat-reactive Video Poster Studio, Liquid Glass shaders, Omni Island, home widgets, listening stats, and sleep timer.',
      ],
      tested: [
        'Verified on build v1.3.1 (build 23): cargo test --release (15/15 passed), 86 Flutter test suites (369/369 passed), flutter analyze (0 issues), 16 KB page-aligned arm64-v8a APK signing/alignment checks, and live capture of 32 screenshots and 7 screen recordings on Vivo Y100 4G (Android 16).',
      ],
      inDevelopment: [
        'Ongoing expansion work on the active development branch (Listen Together 2.0 requiring an external sync relay server, per-device auto-switching audio profiles, and local tag/duplicate management refinements).',
      ],
      notFullyTested: [
        'Broad cross-device testing across older Android versions and diverse OEM audio stacks beyond the primary Vivo Y100 4G test device has not yet been completed for wide public release.',
      ],
    },
    scope: [
      'Arsitektur UI Flutter, shader GLSL Liquid Glass, dan token tema terpusat Automatic/Manual',
      'Modifikasi fork just_audio_omni (Media3/ExoPlayer) + jembatan JNI ke mesin audio DSP Rust',
      'Pengembangan modul native Android Kotlin (Omni Island, widget, pemindai media, Studio Poster)',
    ],
    scopeEn: [
      'Flutter UI architecture, custom GLSL Liquid Glass shaders, and centralized Automatic/Manual theme tokens',
      'Custom just_audio_omni (Media3/ExoPlayer) fork plus Kotlin-to-Rust JNI audio DSP pipeline',
      'Native Android Kotlin modules (Omni Island, home widgets, local media scanner, Poster Studio)',
    ],
    status: 'Real Project · Android (v1.3.1)',
    statusEn: 'Real Project · Android (v1.3.1)',
    tags: ['Flutter', 'Rust DSP', 'Kotlin/JNI', 'Media3', 'Android'],
    tagsEn: ['Flutter', 'Rust DSP', 'Kotlin/JNI', 'Media3', 'Android'],
    tech: 'Flutter · Dart · Rust (JNI Audio DSP) · Kotlin/Java · Android Media3 / ExoPlayer',
    techList: [
      'Flutter & Dart',
      'Rust Audio DSP (JNI)',
      'Kotlin & Java (Android)',
      'Android Media3 / ExoPlayer',
      'GLSL Shaders',
      'SQLite / Local Cache',
    ],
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
      'Situs layanan pembuatan website profil bisnis, UMKM, dan landing page yang fokus pada kecepatan muat dan struktur SEO rapi.',
    oneLinerEn:
      'Web studio showcase for business, SME, and profile websites focused on fast loading and clean technical SEO.',
    shortDesc:
      'Situs layanan pembuatan website profil bisnis, UMKM, dan landing page yang fokus pada kecepatan muat dan struktur SEO rapi.',
    shortDescEn:
      'Web studio showcase for business, SME, and profile websites focused on fast loading and clean technical SEO.',
    summary:
      'AURA GLOBAL Web Studio adalah situs layanan pembuatan website yang saya bangun untuk menampilkan paket layanan, contoh struktur halaman, dan jalur pemesanan bagi pelaku usaha lokal maupun individu.',
    summaryEn:
      'AURA GLOBAL Web Studio is a web development service site I built to present service scopes, responsive layouts, and direct contact flows for local businesses and independent clients.',
    provenRole:
      'Saya membangun antarmuka React dan Tailwind CSS, mengonversi aset ke format WebP, menyusun metadata Schema.org dan Open Graph, serta menyiapkan alur kontak calon klien.',
    provenRoleEn:
      'I built the React and Tailwind CSS frontend, converted visual assets to WebP, structured Schema.org and Open Graph metadata, and wired the client inquiry flow.',
    scope: [
      'Perancangan antarmuka katalog layanan web yang responsif di ponsel dan desktop',
      'Optimasi ukuran bundel Vite serta kompresi aset gambar ke format WebP',
      'Penerapan metadata Open Graph, canonical, dan Schema.org untuk pengindeksan mesin pencari',
    ],
    scopeEn: [
      'Responsive service showcase layout across mobile and desktop screens',
      'Lightweight Vite bundling and WebP asset optimization',
      'Open Graph, canonical, and Schema.org structured metadata for search indexing',
    ],
    status: 'Platform Live',
    statusEn: 'Live Platform',
    tech: 'React · Tailwind CSS · Vite · SEO Metadata',
    techList: ['React', 'Tailwind CSS', 'Vite', 'SEO Metadata', 'PWA Ready'],
    link: 'https://auraglobal.my.id/',
    hasExternalLink: true,
    image: '/images/projects/aura-global.webp',
    imageJpg: '/images/projects/aura-global.jpg',
    imageWidth: 1024,
    imageHeight: 575,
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
      'NEXUS AI OFFICE adalah proyek eksplorasi arsitektur ruang kerja multi-agent yang sedang saya kembangkan. Fokus utamanya adalah memetakan bagaimana beberapa agen AI dapat berbagi konteks kerja dan membagi tugas secara terstruktur melalui satu antarmuka pantau.',
    summaryEn:
      'NEXUS AI OFFICE is an ongoing multi-agent workspace exploration focused on coordinating specialized AI agents around a shared context board and structured task handoffs.',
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
    imageWidth: 1024,
    imageHeight: 575,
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
      'Robot asisten suara AI berbasis ESP32-S3-N16R8 dengan layar TFT ILI9341 dan firmware kustom di atas ekosistem XiaoZhi (termasuk pemutar radio MP3 native & MCP tools).',
    oneLinerEn:
      'ESP32-S3-N16R8 AI voice assistant robot with an ILI9341 TFT display and custom firmware extensions built on XiaoZhi (including native MP3 web radio and MCP tools).',
    shortDesc:
      'Robot asisten suara AI berbasis ESP32-S3-N16R8 dengan driver layar ILI9341 kustom, perbaikan I2S MAX98357A, dan pemutar radio MP3 PSRAM di atas basis XiaoZhi v2.6.0.',
    shortDescEn:
      'ESP32-S3-N16R8 AI voice assistant robot with custom ILI9341 board support, MAX98357A I2S fix, and PSRAM MP3 radio streaming built on XiaoZhi v2.6.0.',
    summary:
      'ALEKSA adalah robot asisten suara AI fisik berbasis mikrokontroler ESP32-S3-N16R8 yang saya rakit dan sesuaikan firmware-nya di atas ekosistem open-source XiaoZhi (v2.6.0). Alih-alih menggunakan firmware bawaan mentah, proyek ini menambahkan dukungan target board khusus untuk modul LCD TFT 2,4 inci ILI9341, pemetaan GPIO yang aman dari jalur Octal PSRAM, perbaikan output audio I2S dual-slot untuk amplifier MAX98357A, serta modul pemutar radio online & streaming MP3 berbasis perintah suara (MCP) pada varian Plus.',
    summaryEn:
      'ALEKSA is a physical AI voice assistant robot built on the ESP32-S3-N16R8 microcontroller by extending the open-source XiaoZhi (v2.6.0) ecosystem. Rather than running stock unmodified firmware, this build adds custom board targets for a 2.4-inch ILI9341 SPI TFT display, Octal PSRAM-safe GPIO mapping, dual-slot I2S audio compatibility for the MAX98357A amplifier, and a voice-controlled MP3 web radio module on the Plus variant.',
    provenRole:
      'Saya merakit rangkaian perangkat keras ESP32-S3 (layar ILI9341, mikrofon INMP441, amplifier MAX98357A, dan tombol kontrol), menelusuri bug layar putih akibat ketidakcocokan driver ST7789, menulis definisi board kustom (bread-compact-wifi-ili9341 Standard dan Plus), memperbaiki mode slot I2S amplifier, serta membangun modul RadioPlayer C++ berbasis minimp3 dan PSRAM yang terhubung ke server MCP.',
    provenRoleEn:
      'I assembled and wired the ESP32-S3 hardware (ILI9341 TFT, INMP441 mic, MAX98357A amp, and control button), diagnosed the blank white screen caused by the stock ST7789 driver mismatch, authored two custom board definitions (bread-compact-wifi-ili9341 Standard and Plus), fixed MAX98357A dual-slot I2S output, and built the C++ PSRAM-backed minimp3 RadioPlayer integrated with MCP voice tools.',
    baseVsCustom: {
      baseTitle: 'Bagian dari Basis Firmware XiaoZhi (xiaozhi-esp32 v2.6.0)',
      baseItems: [
        'Fondasi konektivitas Wi-Fi (WifiBoard), pairing/konfigurasi jaringan, dan protokol komunikasi WebSocket ke layanan AI suara XiaoZhi.',
        'Mesin status percakapan suara bawaan (Starting, Listening, Speaking), rendering antarmuka dasar LVGL, serta kerangka kerja McpServer dan SingleLed/Button.',
      ],
      customTitle: 'Modifikasi, Integrasi & Kode yang Dikembangkan untuk ALEKSA',
      customItems: [
        'Dua target board baru di main/boards/ (bread-compact-wifi-ili9341 Standard dan bread-compact-wifi-ili9341-plus) beserta integrasi Kconfig/CMakeLists menggunakan driver resmi espressif/esp_lcd_ili9341 di bus SPI3 40 MHz (240x320 RGB565, urutan sub-piksel BGR, color inversion disesuaikan untuk panel non-IPS).',
        'Pemetaan ulang seluruh pin GPIO layar (GPIO 21, 40, 41, 45, 47) dan audio simplex I2S (GPIO 4–7, 15, 16) agar benar-benar terisolasi dari pin Octal PSRAM internal ESP32-S3-N16R8 (GPIO 33–37).',
        'Perbaikan output audio di audio_codec.cc & NoAudioCodecSimplex dengan mengaktifkan I2S_STD_SLOT_BOTH agar kompatibel dengan amplifier MAX98357A serta optimasi volume keluaran.',
        'Pengembangan modul native RadioPlayer (radio_player.cc/.h + minimp3.h) pada varian Plus: streaming 11 stasiun radio Indonesia dan URL MP3 langsung, alokasi buffer scratch 16,6 KB dan PCM ke Octal PSRAM (MALLOC_CAP_SPIRAM), resampling dinamis ke 24 kHz lewat esp_ae_rate_cvt, downmix mono, jeda otomatis saat AI mendengarkan/berbicara, pembaruan layar thread-safe, 4 tool suara MCP (self.radio.play, stop, get_status, list_stations), serta integrasi LampController pada GPIO 18.',
      ],
    },
    baseVsCustomEn: {
      baseTitle: 'Inherited from XiaoZhi Base Firmware (xiaozhi-esp32 v2.6.0)',
      baseItems: [
        'Core Wi-Fi management (WifiBoard), network provisioning, and WebSocket voice communication with the XiaoZhi AI backend.',
        'Voice interaction state machine (Starting, Listening, Speaking), LVGL display framework, and base McpServer/Button/LED abstractions.',
      ],
      customTitle: 'Custom Modifications & Code Built for ALEKSA',
      customItems: [
        'Added two custom board targets under main/boards/ (bread-compact-wifi-ili9341 Standard and bread-compact-wifi-ili9341-plus) wired into Kconfig/CMakeLists using espressif/esp_lcd_ili9341 over SPI3 at 40 MHz (240x320 RGB565 BGR with corrected color inversion for non-IPS V1.3 modules).',
        'Isolated all SPI display pins (GPIO 21, 40, 41, 45, 47) and simplex I2S audio pins (GPIO 4–7, 15, 16) away from ESP32-S3-N16R8 dedicated Octal PSRAM pins (GPIO 33–37) to avoid memory panics.',
        'Patched audio_codec.cc and NoAudioCodecSimplex to enable dual-slot I2S_STD_SLOT_BOTH output for MAX98357A amplifier compatibility and tuned audio volume.',
        'Built the C++ RadioPlayer module (radio_player.cc/.h + minimp3.h) scoped to the Plus variant: 11 Indonesian radio streams plus direct MP3 URLs, 16.6 KB minimp3 scratch and stream buffers allocated in Octal PSRAM (MALLOC_CAP_SPIRAM), dynamic esp_ae_rate_cvt resampling to 24 kHz, mono downmixing, auto-pause during AI speech/listening, thread-safe LCD updates, 4 MCP voice tools (self.radio.play, stop, get_status, list_stations), and optional LampController on GPIO 18.',
      ],
    },
    hardwareStack: [
      'Mikrokontroler: ESP32-S3-N16R8 (Wi-Fi, 16 MB Flash, 8 MB Octal PSRAM)',
      'Display: Modul LCD TFT SPI 2,4 inci ILI9341 (240x320 RGB565, PCB V1.3, bus SPI3 40 MHz, mode write-only tanpa touch/SD)',
      'Input Audio: Mikrofon MEMS I2S INMP441 (simplex I2S 16 kHz pada GPIO 4, 5, 6)',
      'Output Audio: Amplifier I2S MAX98357A + speaker (simplex I2S 24 kHz dual-slot pada GPIO 7, 15, 16)',
      'Kontrol & Periferal: Tombol Boot (GPIO 0 untuk stop radio / toggle chat / konfigurasi Wi-Fi), LED status RGB (GPIO 48), dan pin kontrol lampu MCP (GPIO 18)',
      'Firmware & Pustaka: ESP-IDF (C/C++), basis XiaoZhi v2.6.0, esp_lcd_ili9341, LVGL, minimp3, esp_ae_rate_cvt, dan MCP Tools',
    ],
    hardwareStackEn: [
      'Microcontroller: ESP32-S3-N16R8 (Wi-Fi, 16 MB Flash, 8 MB Octal PSRAM)',
      'Display: 2.4-inch ILI9341 SPI TFT LCD (240x320 RGB565, V1.3 PCB, SPI3 40 MHz write-only without touch/SD)',
      'Audio Input: INMP441 I2S MEMS microphone (16 kHz simplex I2S on GPIO 4, 5, 6)',
      'Audio Output: MAX98357A I2S amplifier + speaker (24 kHz dual-slot simplex I2S on GPIO 7, 15, 16)',
      'Controls & Peripherals: Boot button (GPIO 0 for stopping radio / toggling chat / Wi-Fi config), built-in status LED (GPIO 48), and optional MCP lamp pin (GPIO 18)',
      'Firmware & Libraries: ESP-IDF (C/C++), XiaoZhi v2.6.0 base, esp_lcd_ili9341, LVGL, minimp3, esp_ae_rate_cvt, and MCP Tools',
    ],
    challenges: [
      'Layar putih permanen pada firmware bawaan: board bawaan bread-compact-wifi-lcd memanggil driver ST7789 dengan inversi warna aktif, padahal panel fisik memakai controller ILI9341. Diselesaikan dengan menulis target board ILI9341 terpisah memakai esp_lcd_ili9341 dan mematikan inversi warna untuk panel non-IPS.',
      'Suara tidak keluar optimal di MAX98357A: konfigurasi slot I2S tunggal tidak selalu cocok dengan modul amplifier. Diselesaikan dengan mengaktifkan I2S_STD_SLOT_BOTH pada jalur speaker simplex.',
      'Crash/reboot saat memutar stream MP3 radio: dekoder minimp3 memakai scratch buffer ~16,6 KB yang menguras stack task FreeRTOS dan update layar lintas thread memicu konflik LVGL. Diselesaikan dengan memindahkan seluruh buffer ke Octal PSRAM (MALLOC_CAP_SPIRAM), menaikkan stack task menjadi 16 KB, dan menjadwalkan pembaruan LCD lewat Application::GetInstance().Schedule().',
    ],
    challengesEn: [
      'Blank white screen on stock firmware: the default bread-compact-wifi-lcd target hardcoded the ST7789 driver with color inversion enabled, whereas the physical 2.4-inch module uses an ILI9341 controller. Resolved by creating dedicated ILI9341 board targets using esp_lcd_ili9341.',
      'Audio compatibility on MAX98357A: resolved by switching the simplex I2S speaker output to dual-slot I2S_STD_SLOT_BOTH.',
      'Stack overflow reboots during live MP3 radio playback: minimp3 required a ~16.6 KB scratch buffer that overflowed task stack, while cross-thread display calls conflicted with LVGL. Resolved by allocating decoder and stream buffers in Octal PSRAM (MALLOC_CAP_SPIRAM), expanding task stack to 16 KB, and routing LCD updates through Application::GetInstance().Schedule().',
    ],
    implementationStatus: {
      implemented: [
        'Rangkaian hardware ESP32-S3-N16R8 + ILI9341 + INMP441 + MAX98357A, dua varian board firmware (Standard dan Plus dengan RadioPlayer MP3 + 4 tool MCP), serta konfigurasi Kconfig/CMakeLists ESP-IDF.',
      ],
      tested: [
        'Build firmware ESP-IDF untuk kedua varian ILI9341 serta verifikasi fisik layar TFT, input suara mikrofon, keluaran speaker MAX98357A, dan stabilitas memori PSRAM saat streaming MP3.',
      ],
      inDevelopment: [
        'Penyesuaian daftar stasiun radio aktif dan penyempurnaan respons interaksi di perangkat fisik.',
      ],
      notFullyTested: [
        'Ketersediaan jangka panjang setiap URL stream radio pihak ketiga bergantung pada server stasiun masing-masing dan dapat berubah sewaktu-waktu.',
      ],
    },
    implementationStatusEn: {
      implemented: [
        'Physical ESP32-S3-N16R8 + ILI9341 + INMP441 + MAX98357A assembly, both Standard and Plus (PSRAM MP3 RadioPlayer + 4 MCP tools) firmware board targets, and ESP-IDF Kconfig/CMake integration.',
      ],
      tested: [
        'Compiled ESP-IDF builds for both ILI9341 variants and verified display initialization, microphone capture, MAX98357A speaker output, and PSRAM stability during MP3 playback on hardware.',
      ],
      inDevelopment: [
        'Refining active Indonesian radio stream endpoints and on-device interaction behavior.',
      ],
      notFullyTested: [
        'Long-term uptime of individual third-party radio stream URLs depends on external broadcasters.',
      ],
    },
    features: [],
    featuresEn: [],
    scope: [
      'Perakitan & wiring hardware ESP32-S3-N16R8, LCD TFT ILI9341, INMP441, dan MAX98357A',
      'Pengembangan dua board target kustom di atas basis XiaoZhi v2.6.0 (Standard & Plus)',
      'Implementasi modul RadioPlayer MP3 berbasis minimp3, Octal PSRAM, dan MCP voice tools',
    ],
    scopeEn: [
      'Hardware wiring for ESP32-S3-N16R8, ILI9341 TFT LCD, INMP441 mic, and MAX98357A amp',
      'Custom Standard and Plus ESP-IDF board targets extending XiaoZhi v2.6.0',
      'PSRAM-backed minimp3 RadioPlayer module integrated with MCP voice tools',
    ],
    status: 'Perangkat Keras AI · ESP32-S3',
    statusEn: 'AI Hardware · ESP32-S3',
    tags: ['ESP32-S3', 'ESP-IDF / C++', 'XiaoZhi (Custom)', 'ILI9341', 'I2S Audio'],
    tagsEn: ['ESP32-S3', 'ESP-IDF / C++', 'XiaoZhi (Custom)', 'ILI9341', 'I2S Audio'],
    tech: 'ESP32-S3-N16R8 · ESP-IDF (C++) · XiaoZhi v2.6.0 (Custom Board & RadioPlayer) · ILI9341 · INMP441 · MAX98357A',
    techList: [
      'ESP32-S3-N16R8 (16MB / 8MB PSRAM)',
      'ESP-IDF (C/C++)',
      'XiaoZhi v2.6.0 (Modified)',
      'ILI9341 SPI TFT (esp_lcd)',
      'I2S (INMP441 & MAX98357A)',
      'minimp3 & MCP Tools',
    ],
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
    imageAlt: 'Foto papan perangkat keras GPU komputasi paralel NVIDIA untuk akselerasi kecerdasan buatan',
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
    imageAlt: 'Foto perangkat switch jaringan Ethernet dan kabel infrastruktur server keamanan siber',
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
    imageAlt: 'Foto papan mikrokontroler Arduino Uno untuk eksperimen robotika dan sistem tertanam',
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
