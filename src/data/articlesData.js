/**
 * Data Artikel, Studi Kasus, dan Esai Teknis Reski Setiawan
 * 
 * Ditulis dalam sudut pandang orang pertama ("saya"), faktual, mendalam,
 * dan dioptimalkan secara semantik untuk Google AI Overviews, Entity Indexing,
 * dan Knowledge Graph Search.
 */

export const ARTICLE_CATEGORIES = [
  'Semua',
  'Profil & Karir',
  'Studi Kasus Produk',
  'Riset & Eksplorasi AI',
  'Riset & Keamanan Siber',
  'Pendidikan Vokasi',
  'SEO & Rekayasa Web',
]

export const articlesData = [
  {
    id: 1,
    slug: 'profil-reski-setiawan-siswa-smkn-1-talaga-pplg-solo-developer',
    title: 'Catatan Siswa PPLG SMKN 1 Talaga: Memadukan Kurikulum Kejuruan dan Eksplorasi Coding Mandiri',
    excerpt:
      'Pengalaman nyata Reski Setiawan sebagai siswa kelas 10 PPLG SMKN 1 Talaga: rutinitas belajar algoritma di kelas, praktikum web kejuruan, dan cara membagi waktu untuk eksplorasi mandiri.',
    category: 'Pendidikan Vokasi',
    publishedDate: '2026-10-15',
    lastModified: '2026-11-20',
    readTime: '6 menit',
    author: {
      name: 'Reski Setiawan',
      role: 'Siswa Kelas 10 PPLG SMKN 1 Talaga',
      location: 'Talaga, Majalengka, Jawa Barat',
    },
    keywords: [
      'PPLG SMKN 1 Talaga',
      'Belajar Coding SMK',
      'Siswa PPLG Majalengka',
      'Kurikulum PPLG Kelas 10',
      'Pengalaman Belajar PPLG',
      'Eksplorasi Belajar Software Engineer',
      'SMKN 1 Talaga Rekayasa Perangkat Lunak',
      'Tips Belajar Siswa SMK',
    ],
    coverImage: '/images/articles/pplg-smk-learning.webp',
    content: `
## Realitas Keseharian di Kelas 10 PPLG SMKN 1 Talaga

Banyak orang mengira belajar di jurusan **Pengembangan Perangkat Lunak dan Gim (PPLG)** di SMKN 1 Talaga hanya duduk di depan layar komputer sambil mengetik sintaks koding sepanjang hari. Sebagai siswa aktif kelas 10, kenyataannya jauh lebih luas dan menantang dari sekadar menghafal bahasa pemrograman.

Di SMK vokasi, kami dibiasakan untuk melihat masalah nyata terlebih dahulu sebelum menulis satu baris kode pun. Pelajaran dimulai dari bagaimana merancang alur logika yang runtut menggunakan diagram alur (*flowchart*), menuliskan langkah komputasi dalam bentuk *pseudocode*, dan memahami bagaimana mesin mengeksekusi instruksi dari memori.

Suasana di lab komputer SMKN 1 Talaga menuntut kolaborasi dan diskusi antar-teman. Ketika sebuah kode program mengalami *error* atau *bug*, kami belajar untuk membaca pesan kesalahan dengan tenang, melakukan *debugging* langkah demi langkah, dan saling memeriksa logika teman sebangku. Lingkungan belajar terapan ini melatih kedisiplinan dan mental tahan uji yang sangat penting bagi calon software engineer.

---

## Materi Kejuruan yang Sedang Ditekuni

Pada tahun pertama di jenjang SMK jurusan PPLG, materi pembelajaran berfokus pada fondasi komputasi yang fundamental:

1. **Logika & Algoritma Komputasi:** Mengasah cara berpikir komputasional (*computational thinking*). Kami belajar bagaimana memecah masalah besar menjadi modul-modul kecil, menangani percabangan kondisi (*if-else*), dan mengoptimalkan perulangan (*loops*).
2. **Pemrograman Web Dasar:** Mempelajari Semantic HTML5 untuk menyusun dokumen web yang berstruktur rapi dan aksesibel, CSS3 untuk tata letak responsif, serta dasar-dasar JavaScript untuk manipulasi DOM.
3. **Basis Data & Integritas Relasional:** Mengenal cara merancang tabel basis data, menentukan *primary key* dan *foreign key*, serta menulis kueri SQL dasar untuk manipulasi data.
4. **Disiplin Version Control:** Memahami alur kerja Git dasar—bagaimana membuat *commit*, mengelola *branch*, dan mendokumentasikan kode di repositori GitHub.

Fondasi kurikulum formal ini menjadi acuan penting bagi saya agar tidak terbiasa menulis kode secara serampangan. Pembahasan lengkap kurikulum kejuruan ini juga saya rangkum di halaman [Pendidikan Vokasi Resmi](/pendidikan).

---

## Manajemen Waktu: Sekolah Kejuruan dan Belajar Mandiri

Tantangan terbesar yang saya hadapi sebagai siswa vokasi adalah membagi waktu. Di siang hari, fokus utama saya sepenuhnya untuk menyerap materi kurikulum, menyelesaikan tugas praktikum sekolah, dan berpartisipasi aktif dalam kegiatan belajar mengajar.

Sepulang sekolah, saya menyisihkan waktu 2 hingga 3 jam di malam hari untuk belajar mandiri:
- **Membaca Dokumentasi Asli:** Alih-alih hanya menonton tutorial video secara pasif, saya membiasakan diri membaca dokumentasi resmi framework seperti MDN Web Docs, React Docs, Tailwind CSS, dan Supabase.
- **Menerapkan Teori ke Proyek Riil:** Teori struktur data dan komponen web yang dipelajari di kelas langsung saya uji penerapannya ke platform yang sedang saya kembangkan, seperti [LifeHub AI Workspace](/proyek/lifehub-ai).
- **Mengambil Sertifikasi Industri:** Untuk mengukur apakah pemahaman saya sudah selaras dengan standar industri, saya mengikuti program pelatihan terverifikasi di Dicoding, Cisco Networking Academy, dan Fortinet.

---

## Pelajaran Berharga untuk Sesama Rekan Pelajar

Dari pengalaman menjalani semester awal di SMKN 1 Talaga jurusan PPLG, ada beberapa pelajaran penting yang ingin saya bagikan kepada rekan-rekan sesama pelajar:

1. **Jangan Takut Menghadapi Error:** Error bukanlah tanda kegagalan, melainkan petunjuk dari komputer tentang apa yang perlu diperbaiki. Di setiap error yang berhasil dipecahkan, di situlah pemahaman kita bertambah.
2. **Kembangkan Karya Mandiri:** Jangan membatasi diri hanya pada tugas-tugas yang diberikan guru. Cobalah membuat proyek kecil yang benar-benar bisa dipakai oleh diri sendiri atau keluarga.
3. **Pahami Logika Sebelum Framework:** Framework teknologi akan terus berganti setiap beberapa tahun, tetapi pemahaman logika komputasi, algoritma, dan struktur data akan tetap relevan sepanjang masa.

Bagi saya, bersekolah di SMKN 1 Talaga jurusan PPLG adalah pilihan tepat yang memberikan pijakan kuat untuk terus bertumbuh di industri teknologi.
    `,
  },
  {
    id: 2,
    slug: 'membangun-lifehub-ai-personal-workspace-pwa',
    title: 'Studi Kasus Teknis LifeHub AI: Rekayasa PWA, Mode Tamu, dan Sinkronisasi Supabase',
    excerpt:
      'Dokumentasi arsitektur teknis LifeHub AI: implementasi mode tamu tanpa login wajib, sinkronisasi cloud Supabase Auth, caching shell PWA, dan penanganan keterbatasan perangkat.',
    category: 'Studi Kasus Produk',
    publishedDate: '2026-10-14',
    lastModified: '2026-11-20',
    readTime: '8 menit',
    author: {
      name: 'Reski Setiawan',
      role: 'Solo Developer of LifeHub AI',
      location: 'Talaga, Majalengka, Jawa Barat',
    },
    keywords: [
      'LifeHub AI Arsitektur',
      'Studi Kasus PWA',
      'Supabase Auth Web',
      'Guest Mode LocalStorage',
      'Teknis LifeHub AI',
      'Aplikasi Web Produktivitas',
      'Progressive Web App Offline',
    ],
    coverImage: '/images/articles/lifehub-ai.webp',
    content: `
## Latar Belakang Masalah & Keputusan Arsitektur

Saat merencanakan pembangunan **LifeHub AI** (dapat diakses di [https://lifehub-ai.my.id/](https://lifehub-ai.my.id/)), masalah utama yang ingin saya pecahkan adalah **friksi akses pada aplikasi produktivitas umum**. 

Banyak aplikasi catatan dan manajemen tugas mewajibkan proses pendaftaran (*sign-up*) yang berbelit-belit, verifikasi email berlapis, atau unduhan aplikasi native berukuran puluhan megabyte sebelum pengguna dapat mencatat satu butir daftar belanja atau tugas harian. Di sisi lain, bagi pengguna di wilayah dengan sinyal internet yang tidak selalu stabil, ketergantungan pada koneksi jaringan terus-menerus sering kali membuat aplikasi gagal dibuka saat dibutuhkan.

Dari identifikasi masalah tersebut, saya menetapkan keputusan rekayasa dasar:
1. **Pemisahan Lapisan Akses:** Pengguna harus bisa langsung menggunakan aplikasi seketika tanpa login (*Zero-Friction Guest Mode*).
2. **Penyimpanan Lokal Sebagai Prioritas Utama:** Semua mutasi data awal disimpan di penyimpanan peramban klien terlebih dahulu sebelum memerlukan jaringan.
3. **PWA Standar W3C:** Menggunakan Progressive Web App agar aplikasi dapat diinstal ke layar beranda (*homescreen*) Android, iOS, maupun desktop dengan ukuran sangat ringan.

Spesifikasi produk dan tangkapan layar antarmuka dapat dilihat pada [Katalog Proyek LifeHub AI](/proyek/lifehub-ai). Di artikel ini, saya membedah implementasi kode dan tantangan teknisnya.

---

## Implementasi Teknis: Zero-Friction Guest Mode

Untuk mewujudkan mode tamu yang mulus, saya merancang struktur penyimpanan klien berbasis *browser storage* terstruktur:

- Saat pertama kali membuka aplikasi, sebuah sesi unik lokal dibuat secara otomatis tanpa meminta kredensial apa pun.
- Objek tugas (*tasks*), catatan kilat (*notes*), dan catatan pengeluaran (*finance logs*) disimpan dalam format JSON terstruktur di memori lokal peramban.
- Seluruh operasi *Create, Read, Update, Delete (CRUD)* dieksekusi secara instan di sisi klien dengan waktu respons sub-10 milidetik, tanpa latensi panggilan API server.

Keuntungan terbesar pendekatan ini adalah pengguna dapat langsung merasakan nilai fungsional aplikasi sejak detik pertama, sekaligus memastikan privasi data tetap berada di perangkat pengguna selama mode tamu aktif.

---

## Integrasi Supabase Auth & Migrasi Data

Mode tamu sangat cepat, tetapi memiliki keterbatasan: data akan hilang jika pengguna menghapus riwayat peramban atau ingin membuka catatan dari laptop yang berbeda. Solusinya adalah menyediakan opsi sinkronisasi awan (*cloud sync*) opsional menggunakan **Supabase**.

Tantangan rekayasa yang muncul adalah: *Bagaimana memindahkan data yang sudah dibuat pengguna saat mode tamu ke akun Supabase tanpa terjadi duplikasi atau data hilang?*

Alur logika migrasi yang saya terapkan:
1. Ketika pengguna menekan tombol *Sinkronkan Akun*, alur Supabase Auth (email dan kata sandi terenkripsi) dijalankan.
2. Setelah sesi Supabase diverifikasi berhasil (*session token* aktif), sebuah fungsi sinkronisasi membaca *state* data lokal mode tamu.
3. Data lokal tersebut dipetakan ke baris tabel PostgreSQL di Supabase dengan menyematkan \`user_id\` pengguna yang bersangkutan.
4. Flag sinkronisasi ditandai sukses, dan aplikasi beralih ke mode sinkronisasi berkala real-time. Jika pengguna kemudian *log out*, data cloud tetap tersimpan aman di server Supabase.

---

## Konfigurasi Progressive Web App (PWA) untuk Akses Offline

Agar LifeHub AI dapat dibuka layaknya aplikasi native, saya mengonfigurasi dua berkas inti standar PWA:

1. **Web App Manifest (\`manifest.json\`):**  
   Mendeklarasikan metadata aplikasi: nama aplikasi, ikon beresolusi tinggi, tema warna antarmuka (\`theme_color\`), dan mode tampilan \`standalone\` agar browser chrome bar tersembunyi saat dibuka dari layar beranda ponsel.
2. **Service Worker Caching:**  
   Service worker didaftarkan untuk mencache aset-aset statis inti (*application shell*): berkas HTML, bundle JavaScript terkompresi, CSS Tailwind, dan ikon aset. Ketika pengguna membuka aplikasi di area blank-spot tanpa internet, service worker langsung menyajikan app shell dari cache lokal, sehingga dasbor tugas tetap terbuka tanpa layar putih (*blank page*).

---

## Keterbatasan Sistem Saat Ini & Pelajaran Rekayasa

Sebagai pengembang mandiri yang membangun platform ini secara mandiri, saya menyadari sejumlah keterbatasan teknis yang masih perlu disempurnakan:
- **Penyelesaian Konflik Multi-Perangkat:** Jika pengguna mengedit catatan yang sama dari dua perangkat berbeda saat salah satu perangkat offline, sistem saat ini masih mengandalkan prinsip *last-write-wins* sederhana, yang berpotensi menimpa revisi catatan sebelumnya.
- **Batasan Penyimpanan Gambar:** Saat ini catatan di LifeHub AI difokuskan pada teks ringkas dan belum mendukung unggahan berkas media besar demi menjaga performa penyimpanan Supabase tetap hemat.

Membangun LifeHub AI dari nol memberi saya pelajaran berharga: arsitektur perangkat lunak yang baik bukan tentang menambahkan sebanyak mungkin fitur, melainkan tentang bagaimana menyusun sistem yang handal, cepat diakses, dan menyelesaikan masalah nyata penggunanya.
    `,
  },
  {
    id: 3,
    slug: 'arsitektur-nexus-ai-office-kantor-ai-multi-agent',
    title: 'NEXUS AI OFFICE: Eksplorasi Konsep Kantor Berbasis AI Agent dan Shared Workspace',
    excerpt:
      'Riset arsitektur sistem cerdas: membandingkan alur sekuensial dengan paradigma shared workspace pada multi-agent AI, prototipe visual dashboard, dan peta jalan pengembangannya.',
    category: 'Riset & Eksplorasi AI',
    publishedDate: '2026-10-13',
    lastModified: '2026-11-20',
    readTime: '7 menit',
    author: {
      name: 'Reski Setiawan',
      role: 'System Concept Architect',
      location: 'Talaga, Majalengka, Jawa Barat',
    },
    keywords: [
      'NEXUS AI OFFICE',
      'Multi-Agent Architecture',
      'Shared Workspace AI',
      'Orkestrasi AI Agent',
      'Konsep Sistem Cerdas',
      'Prototipe Antarmuka AI',
      'Riset Kecerdasan Buatan',
    ],
    coverImage: '/images/articles/nexus-ai-office.webp',
    content: `
## Masalah pada Alur Multi-Agent Konvensional

Perkembangan teknologi model bahasa besar (LLM) telah mendorong evolusi kecerdasan buatan dari sekadar asisten tanya-jawab satu arah menjadi agen otonom yang mampu mengeksekusi instruksi multitahap (*agentic workflows*). Namun, dalam menangani tugas yang kompleks—seperti riset komprehensif, penyusunan draf arsitektur, verifikasi kode, dan audit sintaks—penggunaan satu prompt tunggal sering kali menghasilkan halusinasi informasi atau kehilangan konteks.

Solusi konvensional yang sering digunakan saat ini adalah menghubungkan beberapa agent secara berantai sekuensial ($A \rightarrow B \rightarrow C$). Dalam sistem rantai ini, output dari Agent A menjadi input bagi Agent B, dan seterusnya.

Berdasarkan pengamatan dan riset arsitektural yang saya lakukan, metode rantai sekuensial ini memiliki dua kelemahan mendasar:
1. **Distorsi Konteks Akumulatif:** Seperti permainan pesan berbisik, instruksi asli dari pengguna sering kali terdistorsi saat mencapai agent di ujung rantai.
2. **Latensi Tinggi (*Blocking Bottleneck*):** Agent C tidak dapat bekerja sama sekali sebelum Agent B menyelesaikan tugasnya secara penuh, menyebabkan inefisiensi waktu pemrosesan secara drastis.

Dari evaluasi permasalahan inilah saya menggagas inisiatif riset **NEXUS AI OFFICE** (atau sering saya sebut **NEXUS Kantor AI**). Deskripsi showcase proyek dapat dilihat pada [Katalog Proyek NEXUS AI OFFICE](/proyek/nexus-ai-office).

---

## Paradigma Shared Workspace: Ruang Kerja Bersama Multi-Agent

Alih-alih mengalirkan konteks secara berantai dari satu agen ke agen lain, konsep **NEXUS AI OFFICE** mengusulkan arsitektur **Shared Workspace (Ruang Kerja Terbagi)** yang terpusat.

Filosofi dasarnya memodelkan ruang kerja kantor nyata di dunia fisik:
- **Central Context Board (Papan Kerja Bersama):** Semua tujuan proyek (*goals*), berkas masukan pengguna, artefak draf kerja, dan log temuan disimpan di satu papan kerja sentral yang dapat dibaca bersama.
- **Node Agen Spesialis:** Agen dibagi ke dalam beberapa peran yang tegas:
  - *Node Analisis & Perencana (Planner):* Membedah instruksi pengguna menjadi subtugas modular dan menaruhnya di papan kerja.
  - *Node Eksekutor & Riset (Worker):* Mengambil subtugas terbuka, mengumpulkan referensi, dan memperbarui draf kerja di papan bersama.
  - *Node Verifikasi & Audit (Auditor):* Memeriksa kesesuaian draf terhadap batasan awal, mendeteksi potensi bug logika, dan memberikan masukan revisi.
- **Sinkronisasi Berbasis Event (*Pub/Sub*):** Setiap pembaruan status di papan kerja memicu notifikasi event secara asinkron ke node yang berkepentingan, sehingga beberapa agen dapat bekerja secara paralel tanpa saling mengunci.

---

## Status Implementasi Saat Ini: Prototipe Visual Dashboard

Sebagai pengembang mandiri yang menjalankan proyek riset ini di sela-sela studi kejuruan PPLG di SMKN 1 Talaga, penting bagi saya untuk bersikap jujur dan transparan mengenai apa yang sudah nyata dibangun dan apa yang masih berstatus konsep:

1. **Yang Sudah Diimplementasikan:**  
   Saya telah membangun **prototipe dashboard antarmuka visual interaktif** menggunakan tumpukan teknologi modern: **Vite, React, dan Tailwind CSS**. Prototipe ini berhasil memvisualisasikan:
   - Status pemantauan siklus kerja agent secara transparan (*Idle, Thinking, Collaborating, Reviewing*).
   - Log simulasi aliran pesan antar-node agen secara real-time.
   - Antarmuka papan pratinjau artefak kerja bersama yang responsif di berbagai ukuran layar.
2. **Manfaat Prototipe Saat Ini:**  
   Prototipe antarmuka ini membantu memvalidasi bagaimana manusia (*Human-in-the-Loop*) dapat mengawasi, menginterupsi, atau menyetujui tindakan yang diambil oleh sistem agen otonom sebelum hasil akhir diserahkan.

---

## Batasan Teknis dan Peta Jalan Riset Lanjutan

Saya membedakan secara tegas antara simulasi antarmuka saat ini dengan implementasi runtime produksi penuh:
- **Orkestrasi Runtime API:** Pengikatan langsung ke API model bahasa besar komersial dengan penanganan token context window dinamis saat ini masih berada dalam tahap rancangan arsitektur dan belum diimplementasikan secara live pada server produksi.
- **Basis Data Vektor Persisten:** Penyimpanan memori jangka panjang (*long-term vector memory*) untuk melacak konteks lintas proyek merupakan target pada peta jalan riset tahap berikutnya.

NEXUS AI OFFICE menjadi laboratorium pembelajaran yang sangat berharga bagi saya untuk mendalami prinsip sistem terdistribusi, desain antarmuka komputasi cerdas, dan etika kolaborasi antara manusia dan agen kecerdasan buatan.
    `,
  },
  {
    id: 4,
    slug: 'dari-arduino-ke-software-engineering-iot-cybersecurity',
    title: 'Dari Arduino & ESP ke Software Engineering: Eksplorasi Keamanan Siber dan Web Modern',
    excerpt:
      'Perjalanan belajar dari logika mikrokontroler kelas 9 SMP, mendalami keamanan siber bersertifikasi Fortinet & Cisco, hingga arsitektur rekayasa perangkat lunak modern.',
    category: 'Riset & Keamanan Siber',
    publishedDate: '2026-10-12',
    lastModified: '2026-10-21',
    readTime: '7 menit',
    author: {
      name: 'Reski Setiawan',
      role: 'Software Engineer & Web Developer',
      location: 'Talaga, Majalengka, Jawa Barat',
    },
    keywords: [
      'Reski Setiawan Arduino',
      'Reski Setiawan ESP32',
      'Reski Setiawan Cybersecurity',
      'Fortinet NSE 3 Reski Setiawan',
      'Cisco Cybersecurity Reski Setiawan',
      'Belajar Coding Kelas 9 SMP',
      'Software Engineer Muda Majalengka',
      'IoT ke Web Development',
    ],
    coverImage: '/images/articles/iot-cybersecurity.webp',
    content: `
## Awal Mula Ketertarikan: Menghidupkan Logika Hardware

Perjalanan saya di dunia teknologi tidak langsung dimulai dari website. Saat masih duduk di bangku **kelas 9 SMP Negeri 1 Talaga**, ketertarikan saya pertama kali terpantik oleh papan sirkuit mikrokontroler: **Arduino Uno** dan modul **ESP8266 / ESP32 (Internet of Things)**.

Bagi saya kala itu, melihat sebaris kode C++ mampu menyalakan lampu indikator, membaca sensor suhu, atau mengirimkan sinyal nirkabel ke layar monitor adalah keajaiban rekayasa yang sangat nyata. Saya menghabiskan waktu senggang untuk merancang berbagai proyek eksperimen otomasi fisik mandiri di rumah.

Dari mikrokontroler, saya belajar hal paling fundamental dalam komputasi:
- **Alokasi Memori Terbatas:** Memahami bagaimana kode harus ditulis secara efisien tanpa memboroskan siklus CPU.
- **Logika Percabangan & Loop:** Menangani input sensor fisik secara real-time.
- **Komunikasi Data Serial & Jaringan:** Bagaimana data dikemas dan dikirim antarperangkat melalui protokol jaringan.

---

## Jembatan Menuju Keamanan Siber (Cybersecurity)

Ketika mulai menghubungkan modul ESP ke jaringan Wi-Fi lokal, timbul pertanyaan penting di benak saya: *Bagaimana data ini diamankan dari penyadapan atau manipulasi pihak luar?*

Rasa penasaran tersebut menuntun saya mendalami dunia **Cybersecurity (Keamanan Siber)** secara serius. Di samping kurikulum sekolah, saya mengikuti pelatihan kredensial industri tingkat internasional:
1. **Fortinet Network Security Associate (NSE 3 Certified):** Memahami arsitektur keamanan jaringan tingkat lanjut, firewall modern, ancaman siber, dan mitigasi zero-trust.
2. **FortiGate 7.6 Operator Self-Paced:** Mengoperasikan sistem keamanan infrastruktur jaringan Fortinet.
3. **Cisco Networking Academy (Introduction to Cybersecurity):** Fondasi integritas data, etika pertahanan siber, enkripsi, dan mitigasi serangan jaringan.

Pemahaman keamanan ini menjadi nilai tambah krusial ketika saya beralih merancang sistem perangkat lunak yang lebih besar.

---

## Evolusi Menuju Software Engineering & Web Modern

Memasuki bangku **SMKN 1 Talaga jurusan Pengembangan Perangkat Lunak dan Gim (PPLG)**, saya membawa bekal disiplin logika hardware dan standar keamanan siber tersebut ke ranah rekayasa perangkat lunak (*software engineering*).

Mengembangkan aplikasi web modern (React, JavaScript, Vite, Tailwind CSS, Supabase, PWA) terasa sangat alami karena saya telah terbiasa memikirkan performa dan alur data dari level paling dasar. Hasil integrasi seluruh pengalaman ini tercermin nyata dalam platform produktivitas yang saya bangun mandiri, seperti **LifeHub AI**.

Bagi saya, perjalanan dari Arduino kelas 9 SMP hingga software engineering hari ini membuktikan satu hal: **fondasi logika yang kuat dan rasa ingin tahu yang tak pernah padam adalah kunci utama seorang engineer.**
    `,
  },
  {
    id: 5,
    slug: 'pendidikan-pplg-smkn-1-talaga-belajar-coding',
    title: 'Belajar PPLG: Membangun Fondasi Software Development',
    excerpt:
      'Suasana pembelajaran di jurusan PPLG (Pengembangan Perangkat Lunak dan Gim) SMKN 1 Talaga: kurikulum kejuruan, disiplin algoritma, dan sinergi pembelajaran otodidak.',
    category: 'Pendidikan Vokasi',
    publishedDate: '2026-10-11',
    lastModified: '2026-10-17',
    readTime: '5 menit',
    author: {
      name: 'Reski Setiawan',
      role: 'Siswa Kelas 10 PPLG',
      location: 'Jawa Barat, Indonesia',
    },
    keywords: [
      'PPLG SMKN 1 Talaga',
      'RPL SMKN 1 Talaga',
      'SMKN 1 Talaga Majalengka',
      'Jurusan PPLG SMK',
      'Belajar Coding di SMK',
      'Pengembangan Perangkat Lunak dan Gim',
      'Reski Setiawan Siswa PPLG',
    ],
    coverImage: '/images/articles/pplg-smk-learning.webp',
    content: `
## Memilih Jalur Vokasi di SMKN 1 Talaga

Ketika memilih sekolah lanjutan, saya memiliki cita-cita yang tegas: **ingin menjadi seorang software engineer yang mandiri dan kompeten**. Pilihan saya jatuh pada **SMKN 1 Talaga** di Jawa Barat, mengambil program keahlian **Pengembangan Perangkat Lunak dan Gim (PPLG)**, yang sebelumnya dikenal luas sebagai Rekayasa Perangkat Lunak (RPL).

Pendidikan kejuruan memberikan keunggulan tersendiri karena sejak dini siswa dibiasakan dengan pola pikir terapan, pemecahan masalah teknis secara logis, dan etika profesional dunia industri.

---

## Materi yang Dipelajari di Kelas 10 PPLG

Di kelas 10 PPLG SMKN 1 Talaga, pembelajaran difokuskan pada fondasi fundamental:
1. **Logika Komputasi & Algoritma:** Memahami flowchart, pseudocode, alur percabangan (if-else), perulangan (looping), dan struktur data dasar.
2. **Dasar Pemrograman Web:** Mempelajari Semantic HTML5 untuk struktur dokumen, CSS3 untuk layout, dan JavaScript untuk interaktivitas dinamis.
3. **Basis Data & Normalisasi:** Mengenal konsep relasi tabel, SQL query dasar, dan integritas data.
4. **Disiplin Version Control:** Memahami cara kerja Git dan repositori GitHub untuk kolaborasi kode.

---

## Menghubungkan Teori Sekolah dengan Proyek Mandiri

Bagi saya, materi di kelas adalah fondasi kokoh, sedangkan proyek mandiri di luar jam sekolah adalah sarana menguji ketahanan fondasi tersebut. Ketika saya membangun **LifeHub AI**, saya mempraktikkan konsep arsitektur modular yang dipelajari di sekolah. Ketika saya bereksperimen dengan mikrokontroler dan sistem web, saya menguji pemahaman logika dan antarmuka di dunia nyata.

Sinergi antara kurikulum vokasi SMKN 1 Talaga dan eksplorasi mandiri inilah yang membuat proses belajar saya berlangsung sangat cepat dan terarah.

---

## Pesan untuk Sesama Rekan Pelajar

Bagi rekan-rekan sesama siswa SMK jurusan PPLG atau siapa pun yang baru memulai belajar pemrograman:
- Jangan hanya puas mengerjakan tugas sekolah. Buatlah proyek nyata yang benar-benar bisa dipakai oleh orang lain.
- Manfaatkan dokumentasi resmi, kursus terpercaya, dan sertifikasi industri global untuk memperkaya wawasan.
- Nikmati proses debugging, karena di setiap error yang berhasil diselesaikan, di situlah kemampuan kita bertumbuh.
    `,
  },
  {
    id: 6,
    slug: 'optimasi-seo-teknis-google-ai-overviews',
    title: 'SEO Teknis dan Knowledge Graph: Membantu Mesin Pencari Memahami Website',
    excerpt:
      'Evolusi Search Engine Optimization menuju Generative Engine Optimization (GEO): implementasi Schema.org JSON-LD, sitemap XML lengkap, dan semantic web agar entitas profil terindeks akurat di Google AI.',
    category: 'SEO & Rekayasa Web',
    publishedDate: '2026-10-10',
    lastModified: '2026-10-17',
    readTime: '8 menit',
    author: {
      name: 'Reski Setiawan',
      role: 'Web Developer & SEO Specialist',
      location: 'Jawa Barat, Indonesia',
    },
    keywords: [
      'SEO Google AI',
      'Google AI Overviews Optimization',
      'Generative Engine Optimization',
      'Schema JSON-LD Person',
      'Entity-First SEO',
      'Knowledge Graph Google',
      'Reski Setiawan SEO',
      'Technical SEO 2026',
    ],
    coverImage: '/images/articles/seo-knowledge-graph.webp',
    content: `
## Pergeseran Paradigma: Dari Kata Kunci ke Entitas Semantik

Dunia mesin pencari telah mengalami revolusi besar dengan hadirnya **Google AI Overviews (SGE)** dan asisten berbasis LLM seperti Google Gemini. Di era ini, mesin pencari tidak lagi sekadar mencocokkan kata kunci (*keyword matching*), melainkan membaca dan memahami hubungan antar **entitas dunia nyata (Entity-Based Knowledge Graph)**.

Ketika seseorang mencari nama seorang developer, misalnya *"Reski Setiawan"*, Google AI berusaha menjawab pertanyaan:
- *Siapakah orang ini?*
- *Di mana ia bersekolah atau bekerja?*
- *Produk perangkat lunak apa yang telah ia buat?*
- *Unit bisnis atau organisasi apa yang ia dirikan?*

Jika website Anda hanya berbentuk halaman tunggal tipis tanpa data terstruktur, AI akan kesulitan memverifikasi fakta tersebut.

---

## Strategi Teknis yang Saya Terapkan di Portofolio Ini

Untuk memastikan portofolio ini dikenali secara akurat oleh Google AI, saya menerapkan pendekatan **Generative Engine Optimization (GEO)** dan **Technical SEO** berlapis:

### 1. Deklarasi Schema.org JSON-LD yang Komprehensif
Saya menyematkan metadata terstruktur format \`@graph\` yang menghubungkan entitas secara eksplisit:
- **Tipe \`Person\`:** Mendeklarasikan nama \`Reski Setiawan\`, peran \`Software Engineer & Web Developer\`, afiliasi pendidikan \`SMKN 1 Talaga (PPLG)\`, serta tautan relasi (\`sameAs\`).
- **Tipe \`ProfessionalService\`:** Menghubungkan kapabilitas rekayasa web, arsitektur antarmuka, dan optimasi performa digital yang dikuasai.
- **Tipe \`SoftwareApplication\`:** Menghubungkan entitas produk \`LifeHub AI\` dan \`NEXUS AI OFFICE\` di mana Reski adalah perancang dan solo developer-nya.
- **Tipe \`BlogPosting\`:** Menyediakan metadata artikel terstruktur lengkap dengan nama penulis, tanggal terbit, dan topik utama.

### 2. Multi-Page Architecture dengan Rich Content
Saya merancang website ini bukan sebagai landing page 1 halaman datar, melainkan situs web komprehensif dengan banyak rute terindeks:
- Halaman Beranda (\`/\`)
- Halaman Profil Detail (\`/profil\`)
- Katalog Karya Lengkap (\`/proyek\`)
- Direktori Layanan (\`/layanan\`)
- Galeri Kredensial & Sertifikat (\`/sertifikat\`)
- Portal Blog & Artikel Teknis (\`/blog\` dan rute artikel masing-masing)
- Halaman Kontak Resmi (\`/kontak\`)

Struktur ini memperluas sitemap XML hingga puluhan URL berkualitas tinggi yang saling terhubung (*internal linking*), memberi sinyal otoritas kuat kepada bot perayap Googlebot.

### 3. File Khusus LLM: \`llms.txt\`
Selain \`robots.txt\` dan \`sitemap.xml\`, saya membuat file \`llms.txt\` di akar domain publik. File ini menyajikan ringkasan profil, produk resmi, dan kanal kontak dalam format Markdown bersih yang dirancang khusus untuk dibaca oleh agen AI saat mengumpulkan konteks ringkas.

---

## Kesimpulan

SEO di masa kini bukan tentang trik atau manipulasi kata kunci. Kunci utama agar website dan profil Anda diakui oleh Google AI adalah **keaslian informasi, struktur data semantik yang presisi, performa muat halaman yang optimal, dan konsistensi hubungan antar entitas**.
    `,
  },
  {
    id: 7,
    slug: 'siapa-reski-setiawan-profil-software-engineer-web-developer',
    title: 'Siapa Reski Setiawan? Filosofi Kerja, Motivasi, dan Perjalanan Rekayasa Perangkat Lunak',
    excerpt:
      'Mengenal sudut pandang dan prinsip kerja Reski Setiawan: motivasi memilih software engineering, filosofi membangun produk digital yang bermanfaat, dan integritas pengembang mandiri.',
    category: 'Profil & Karir',
    publishedDate: '2026-10-20',
    lastModified: '2026-11-20',
    readTime: '6 menit',
    author: {
      name: 'Reski Setiawan',
      role: 'Software Engineer & Web Developer',
      location: 'Talaga, Majalengka, Jawa Barat',
    },
    keywords: [
      'Siapa Reski Setiawan',
      'Reski Setiawan Profil',
      'Filosofi Reski Setiawan',
      'Software Engineer Majalengka',
      'Motivasi Belajar Coding',
      'Prinsip Rekayasa Perangkat Lunak',
      'Pengembang Web Mandiri',
      'PixelForgeDev',
    ],
    coverImage: '/images/articles/profil-developer.webp',
    content: `
## Mengapa Saya Memilih Rekayasa Perangkat Lunak?

Ketika banyak orang bertanya apa yang mendorong saya mendalami dunia teknologi sejak usia muda, jawaban saya selalu berakar pada satu hal sederhana: **daya cipta tanpa batas**. 

Di dunia rekayasa perangkat lunak (*software engineering*), sebuah laptop sederhana dan sambungan internet cukup untuk merancang alat yang dapat mempermudah pekerjaan sehari-hari. Berdomisili di Talaga, sebuah kota kecamatan di Kabupaten Majalengka, Jawa Barat, tidak menjadi penghalang untuk mempelajari standar teknologi global. Melalui baris kode, jarak geografis menjadi tidak relevan; yang menentukan adalah kualitas logika, ketekunan belajar, dan dampak nyata dari solusi yang dihadirkan.

Informasi biodata formal dan riwayat institusi pendidikan saya dapat dilihat langsung pada halaman [Profil Resmi Reski Setiawan](/profil). Di artikel ini, saya ingin membagikan prinsip kerja dan sudut pandang yang mendasari setiap proyek yang saya kerjakan.

---

## Filosofi Kerja: Membangun untuk Dipakai, Bukan Sekadar Tren

Dalam ekosistem pengembangan web saat ini, godaan terbesar seorang pengembang adalah terjebak dalam *hype* teknologi baru: menggunakan framework yang paling rumit hanya demi terlihat canggih, atau menambahkan animasi visual berlebihan yang justru memperlambat perangkat pengguna.

Saya memegang teguh tiga prinsip dasar dalam merancang perangkat lunak:
1. **Mengutamakan Kebutuhan Pengguna Nyata:** Setiap aplikasi yang saya bangun berawal dari masalah friksi harian. Misalnya, saat membangun platform produktivitas, fokus utama saya adalah bagaimana pengguna dapat membuka aplikasi secepat mungkin tanpa dipaksa mengisi formulir pendaftaran yang panjang.
2. **Efisiensi Sumber Daya & Kecepatan Akses:** Perangkat lunak yang baik harus dapat diakses dengan mulus di ponsel berspesifikasi rendah dengan jaringan internet terbatas. Oleh karena itu, saya selalu memperhatikan ukuran bundle aset, performa muat awal (*First Contentful Paint*), dan kemudahan navigasi.
3. **Kode yang Bersih dan Terpelihara (*Maintainability*):** Kode bukan hanya ditulis untuk dimengerti oleh mesin hari ini, melainkan harus mudah dibaca, diuji, dan diperbarui oleh manusia di kemudian hari.

---

## Evolusi Pola Pikir: Dari Mikrokontroler ke Aplikasi Web Modern

Pendekatan rekayasa saya banyak dipengaruhi oleh pengalaman awal belajar mikrokontroler hardware (**Arduino** dan **ESP32/ESP8266**) saat duduk di bangku kelas 9 SMP. 

Pada mikrokontroler, memori komputasi (*RAM*) sangat terbatas—sering kali hanya beberapa kilobyte. Jika pengembang boros alokasi memori atau salah menyusun loop logika, perangkat akan langsung *crash* atau *hang*. Kebiasaan berhitung hemat memori di tingkat perangkat keras fisik ini membentuk insting saya ketika beralih ke rekayasa perangkat lunak web modern:
- Saya terbiasa memikirkan efisiensi alur data sebelum mulai mengoding.
- Saya memprioritaskan keamanan siber sejak awal (*security by design*), memahami bagaimana data dikirim melalui protokol jaringan, dan menerapkan prinsip enkripsi dasar.
- Saya melihat teknologi web bukan sekadar tampilan visual, melainkan sebuah sistem terdistribusi yang harus tangguh menghadapi kegagalan jaringan.

---

## Disambiguasi dan Komitmen Kejujuran Profesional

Di era digital, nama "Reski Setiawan" dapat merujuk ke berbagai individu di berbagai bidang. Untuk menegaskan identitas profesional saya:
- **Identitas Pengembang:** Reski Setiawan (sering menggunakan alias *PixelForgeDev* di platform pengembang).
- **Domain Portofolio Resmi:** [https://reskisetiawan-dev.my.id](https://reskisetiawan-dev.my.id).
- **Prinsip Integritas:** Saya berkomitmen untuk hanya menampilkan proyek, teknologi, dan sertifikasi yang benar-benar saya kerjakan dan pahami sendiri. Saya tidak pernah mengklaim peran yang tidak saya jalankan atau menambahkan metrik palsu. Seluruh katalog proyek dapat dijelajahi di [Katalog Karya Digital](/proyek), dan jalur komunikasi terbuka melalui [Kontak Resmi](/kontak).

Bagi saya, reputasi seorang software engineer dibangun di atas konsistensi karya nyata yang dapat diuji secara publik, kejujuran dalam mengakui batasan kemampuan saat ini, dan kemauan tanpa henti untuk terus belajar.
    `,
  },
  {
    id: 8,
    slug: 'faq-reski-setiawan-pendidikan-proyek-keahlian',
    title: 'FAQ Reski Setiawan: Pertanyaan Umum Seputar Keahlian, Status, dan Proyek',
    excerpt:
      'Jawaban ringkas dan faktual atas pertanyaan umum mengenai Reski Setiawan: status pendidikan kejuruan di SMKN 1 Talaga, portofolio LifeHub AI, keahlian teknologi, dan kontak resmi.',
    category: 'Profil & Karir',
    publishedDate: '2026-10-20',
    lastModified: '2026-11-20',
    readTime: '5 menit',
    author: {
      name: 'Reski Setiawan',
      role: 'Software Engineer & Web Developer',
      location: 'Talaga, Majalengka, Jawa Barat',
    },
    keywords: [
      'FAQ Reski Setiawan',
      'Tanya Jawab Reski Setiawan',
      'Reski Setiawan Sekolah',
      'Status Reski Setiawan',
      'Portofolio Reski Setiawan',
      'Keahlian Reski Setiawan',
      'Kontak Reski Setiawan',
    ],
    coverImage: '/images/articles/seo-knowledge-graph.webp',
    content: `
## Tanya Jawab Resmi Seputar Reski Setiawan

Halaman ini menyajikan jawaban ringkas, spesifik, dan faktual atas pertanyaan yang paling sering diajukan seputar identitas, status pendidikan, teknologi yang dikuasai, dan karya digital **Reski Setiawan**:

---

### Q1: Apa fokus keahlian utama Reski Setiawan?
**Jawaban:**  
Fokus utama Reski Setiawan adalah rekayasa perangkat lunak web modern, mencakup pengembangan antarmuka menggunakan **React, Vite, JavaScript modern, dan Tailwind CSS**, backend dengan **PHP, Laravel, dan Supabase**, perancangan aplikasi **Progressive Web Apps (PWA)**, penerapan **SEO teknis & Schema.org semantik**, serta eksperimen otomasi perangkat keras berbasis **Arduino dan ESP (IoT)**.

---

### Q2: Di mana Reski Setiawan menempuh pendidikan saat ini?
**Jawaban:**  
Reski Setiawan adalah siswa aktif kelas 10 di **SMKN 1 Talaga**, Kabupaten Majalengka, Jawa Barat, pada Program Keahlian **Pengembangan Perangkat Lunak dan Gim (PPLG / RPL)**. Sebelumnya, ia menyelesaikan pendidikan menengah pertama di **SMP Negeri 1 Talaga (lulusan 2026)**. Dokumentasi studi lengkap dapat dilihat di [Halaman Pendidikan](/pendidikan).

---

### Q3: Apa itu platform LifeHub AI dan apakah dapat diakses secara publik?
**Jawaban:**  
**LifeHub AI** adalah platform ruang kerja produktivitas mandiri (*personal workspace*) yang dikembangkan oleh Reski Setiawan sebagai solo developer. Platform ini menyatukan manajemen tugas harian, catatan cerdas, dan pelacak keuangan mikro dengan keunggulan mode tamu (*guest mode*) tanpa login wajib dan kemampuan offline PWA. Platform ini berstatus live dan dapat diakses langsung di [https://lifehub-ai.my.id/](https://lifehub-ai.my.id/). Ulasan proyeknya tersedia di [Katalog Proyek LifeHub AI](/proyek/lifehub-ai).

---

### Q4: Apa status inisiatif proyek NEXUS AI OFFICE?
**Jawaban:**  
**NEXUS AI OFFICE** adalah proyek eksplorasi arsitektur sistem cerdas yang saat ini berada pada tahap perancangan konsep dan prototipe dashboard visual interaktif. Proyek ini memodelkan bagaimana beberapa agen AI otonom dapat saling berkoordinasi di dalam satu *shared workspace*. Rincian konsepnya dapat dibaca di [Showcase Proyek NEXUS AI OFFICE](/proyek/nexus-ai-office).

---

### Q5: Sertifikasi resmi apa saja yang telah diverifikasi?
**Jawaban:**  
Reski Setiawan memegang 8 sertifikasi profesional resmi terverifikasi:
1. **Fortinet:** Network Security Associate (NSE 3 Certified) dan FortiGate 7.6 Operator.
2. **Cisco Networking Academy:** Introduction to Cybersecurity.
3. **Dicoding Indonesia:** Belajar Dasar Pemrograman Web & Belajar Dasar AI.
4. **freeCodeCamp:** Responsive Web Design Certification.
5. **IBM SkillsBuild:** Python for Data Science, AI & Development.
6. **Google & Coursera:** The Fundamentals of Digital Marketing.
7. **SoloLearn:** Python 3 Tutorial Course.  
Bukti kredensial lengkap dapat ditinjau di [Halaman Kredensial & Sertifikat](/sertifikat).

---

### Q6: Apakah Reski Setiawan menerima jasa pembuatan website?
**Jawaban:**  
Ya. Reski Setiawan menerima kerja sama pembuatan website untuk keperluan bisnis, UMKM, profil instansi, dan landing page performa tinggi melalui inisiatif studio web AURA GLOBAL. Informasi detail mengenai paket dan cakupan pekerjaan dapat dibaca di [Direktori Layanan Web](/layanan).

---

### Q7: Bagaimana jalur resmi untuk menghubungi Reski Setiawan?
**Jawaban:**  
Untuk keperluan diskusi teknis, kerja sama proyek web, atau kolaborasi, Anda dapat menghubungi langsung melalui:
- **Email:** \`reskisetiawan301210@gmail.com\`
- **Instagram:** [@qariol](https://www.instagram.com/qariol)
- **TikTok (Riset & Edukasi):** [@nexus_office3](https://www.tiktok.com/@nexus_office3)
- **Formulir Pesan:** Tersedia di [Halaman Kontak Resmi](/kontak).
    `,
  },
  {
    id: 9,
    slug: 'cara-reski-setiawan-merancang-lifehub-ai-solo-developer',
    title: 'Manajemen Produk Solo Developer: Bagaimana Saya Merancang dan Merilis LifeHub AI',
    excerpt:
      'Metodologi kerja mandiri Reski Setiawan dalam merancang LifeHub AI: menentukan batasan fitur MVP, desain antarmuka rendah beban kognitif, dan kedisiplinan deployment.',
    category: 'Studi Kasus Produk',
    publishedDate: '2026-10-20',
    lastModified: '2026-11-20',
    readTime: '6 menit',
    author: {
      name: 'Reski Setiawan',
      role: 'Solo Developer of LifeHub AI',
      location: 'Talaga, Majalengka, Jawa Barat',
    },
    keywords: [
      'Solo Developer Workflow',
      'Merancang Produk Digital',
      'LifeHub AI Solo Dev',
      'Manajemen MVP',
      'Desain Antarmuka Minimalis',
      'Pengembangan Produk Mandiri',
    ],
    coverImage: '/images/articles/lifehub-ai.webp',
    content: `
## Menentukan Ruang Lingkup MVP: Melawan Godaan Feature Creep

Sebagai seorang solo developer yang membangun platform secara mandiri di samping tugas sekolah di SMKN 1 Talaga, tantangan terbesar bukanlah menulis baris kodenya, melainkan **menentukan apa yang TIDAK perlu dibuat**.

Saat merancang [LifeHub AI](https://lifehub-ai.my.id/), ada godaan besar untuk langsung memasukkan puluhan fitur canggih: kalender kompleks, integrasi email pihak ketiga, grafik analitik keuangan rumit, hingga asisten AI generatif. Namun, mencoba membuat terlalu banyak hal sekaligus sebagai pengembang tunggal adalah jalan tercepat menuju proyek yang terbengkalai (*burnout*).

Saya menerapkan prinsip disiplin **Minimum Viable Product (MVP)**:
- Saya membatasi rilis awal hanya pada tiga pilar fungsional paling penting: **manajemen tugas harian**, **catatan kilat**, dan **pelacak pengeluaran mikro**.
- Fitur apa pun yang tidak berkontribusi langsung pada pencatatan cepat dalam kurun waktu kurang dari 30 detik saya coret dari daftar prioritas tahap awal.
- Keputusan ini memungkinkan saya menyelesaikan prototipe fungsional dalam waktu terukur dan segera meluncurkannya ke domain publik untuk diuji coba langsung.

Ulasan sisi arsitektur dan konfigurasi PWA dapat dibaca secara terpisah pada artikel teknis [Studi Kasus Teknis LifeHub AI](/blog/membangun-lifehub-ai-personal-workspace-pwa).

---

## Prinsip Desain Antarmuka: Minimalkan Beban Kognitif

Ketika pengguna membuka aplikasi produktivitas, mereka biasanya berada dalam kondisi terburu-buru: ingin segera mencatat ide yang terlintas di jalan, mengingat tugas yang harus diselesaikan sore hari, atau mencatat pengeluaran harian.

Dari pemahaman tersebut, saya merancang antarmuka LifeHub AI dengan pedoman:
1. **Akses Langsung ke Kolom Input:** Pengguna tidak boleh dipaksa mengklik lebih dari dua kali hanya untuk mulai mengetik tugas baru.
2. **Hirarki Visual yang Bersih:** Menggunakan kontras tipografi yang jelas dan palet warna netral berbasis Tailwind CSS agar mata pengguna tidak cepat lelah saat membuka aplikasi berulang kali dalam sehari.
3. **Responsivitas Ponsel yang Tangguh:** Karena sebagian besar pencatatan pribadi dilakukan dari genggaman ponsel, setiap tombol aksi dan area ketuk (*touch target*) disesuaikan dengan ergonomi jempol layar sentuh.

---

## Manajemen Waktu dan Disiplin Rilis

Mengembangkan produk digital sebagai siswa SMK menuntut kedisiplinan manajemen waktu yang ketat. Di pagi hingga siang hari, energi saya dicurahkan untuk mengikuti kegiatan belajar kejuruan PPLG di SMKN 1 Talaga.

Untuk menjaga keberlanjutan proyek tanpa mengorbankan nilai akademik:
- Saya menerapkan sistem pencatatan *bug tracker* sederhana untuk mencatat masalah teknis yang ditemukan saat aplikasi digunakan sehari-hari.
- Setiap sesi koding di malam hari dibatasi hanya untuk menyelesaikan satu tugas kecil terdefinisi (misalnya: merapikan transisi modal atau memperbaiki fungsi filter tanggal).
- Menghindari perombakan kode massal (*refactor overload*) tanpa rencana pengujian yang jelas.

---

## Pelajaran Utama Menjadi Pengembang Mandiri

Menjalani siklus pengembangan produk secara mandiri—mulai dari survei kebutuhan, pembuatan wireframe, penulisan kode frontend, konfigurasi database Supabase, hingga pemeliharaan DNS dan deployment server—memberikan pemahaman holistik tentang siklus hidup perangkat lunak (*software development lifecycle*).

Pengalaman ini membuktikan bahwa batas antara pelajar dan praktisi industri bukanlah usia atau gelar, melainkan **kedisiplinan mengeksekusi ide menjadi produk riil yang berfungsi stabil dan bermanfaat bagi penggunanya**.
    `,
  },
]

export default articlesData
