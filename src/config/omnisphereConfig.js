/**
 * Konfigurasi terpusat halaman detail & unduhan OmniSphere.
 *
 * ATURAN:
 * - Jangan menaruh berkas APK di repositori atau folder public/.
 * - Hosting APK di luar situs (misalnya GitHub Releases), lalu isi tautan,
 *   ukuran, versi, dan SHA-256 di berkas ini.
 * - Kartu APK yang `downloadUrl`-nya kosong otomatis disembunyikan di halaman publik.
 * - Mode unduhan:
 *   - 'direct' : tombol unduh langsung untuk setiap versi APK yang tautannya sudah terisi.
 *   - 'invite' : menampilkan tombol "Minta Akses" / "Request Access" menuju `inviteUrl`.
 */

export const omnisphereConfig = {
  /** 'direct' (default) | 'invite' */
  downloadMode: 'direct',

  /** Tautan formulir/kontak untuk mode 'invite' (biarkan kosong jika belum dipakai) */
  inviteUrl: '',

  /** Versi rilis terbaru yang dibangun dan diuji */
  releaseVersion: 'v1.3.1',

  /** Tautan video demo lokal (rekaman fitur asli OmniSphere v1.3.1, 1080x1920 H.264/AAC) */
  demoVideoUrl: '/videos/omnisphere-demo.mp4',
  demoVideoPoster: '/images/projects/omnisphere-demo-poster.webp',
  demoVideoWidth: 1080,
  demoVideoHeight: 1920,
  demoVideoCaptionId:
    'Video demonstrasi OmniSphere v1.3.1 di Android: pemutar Liquid Glass, lirik sinkron, Omni Island, jalur audio Rust JNI DSP, equalizer 10-band, visualizer FFT, dan studio poster reaktif (musik demo: Already There — Josh Woodward, CC BY 4.0).',
  demoVideoCaptionEn:
    'OmniSphere v1.3.1 Android demo: Liquid Glass player, synced lyrics, Omni Island, Rust JNI DSP signal path, 10-band equalizer, FFT visualizer, and beat-reactive poster studio (demo track: Already There by Josh Woodward, CC BY 4.0).',

  /** Galeri 3 tangkapan layar asli OmniSphere v1.3.1 (1080x2400, tiga bagian berbeda) */
  screenshots: [
    {
      id: 'signal-path',
      src: '/images/projects/omnisphere-signal-path.webp',
      fallbackSrc: '/images/projects/omnisphere-signal-path.jpg',
      width: 1080,
      height: 2400,
      titleId: 'Pemutar Penuh & Signal Path Rust DSP',
      titleEn: 'Now Playing & Rust DSP Signal Path',
      altId: 'Tangkapan layar Pemutar Penuh OmniSphere dengan Signal Path Inspector yang menampilkan jalur PCM Media3 Zero-Copy DirectBuffer ke Rust JNI DSP',
      altEn: 'OmniSphere Now Playing screenshot with Signal Path Inspector showing Media3 Zero-Copy DirectBuffer PCM into Rust JNI DSP',
      captionId:
        'Inspektor Signal Path di layar pemutar: menampilkan sumber AAC, buffer PCM 16-bit Media3 zero-copy, dan pemrosesan Rust JNI DSP in-process (10-band EQ, Haas, limiter).',
      captionEn:
        'In-player Signal Path Inspector showing AAC input, Media3 16-bit zero-copy PCM buffer, and in-process Rust JNI DSP (10-band EQ, Haas delay, limiter).',
    },
    {
      id: 'equalizer-dsp',
      src: '/images/projects/omnisphere-equalizer-dsp.webp',
      fallbackSrc: '/images/projects/omnisphere-equalizer-dsp.jpg',
      width: 1080,
      height: 2400,
      titleId: 'Equalizer 10-Band & Kalibrasi AutoEQ',
      titleEn: '10-Band Equalizer & AutoEQ Calibration',
      altId: 'Tangkapan layar halaman Equalizer dan DSP 10-Band OmniSphere beserta preset karakter suara dan kalibrasi AutoEQ Headphone/IEM',
      altEn: 'OmniSphere 10-Band Equalizer and DSP screen with sound profiles and Headphone/IEM AutoEQ calibration',
      captionId:
        'Halaman Equalizer 10-Band (-12 dB sampai +12 dB), pengatur preamp gain, 7 profil karakter suara, serta preset kalibrasi AutoEQ headphone/IEM.',
      captionEn:
        '10-Band Equalizer (-12 dB to +12 dB), preamp gain control, 7 sound profiles, and Headphone/IEM AutoEQ calibration presets.',
    },
    {
      id: 'poster-studio',
      src: '/images/projects/omnisphere-poster-studio.webp',
      fallbackSrc: '/images/projects/omnisphere-poster-studio.jpg',
      width: 1080,
      height: 2400,
      titleId: 'Studio Poster Musik 9:16',
      titleEn: '9:16 Music Poster Studio',
      altId: 'Tangkapan layar Editor Poster Musik 9:16 OmniSphere dengan pilihan gaya kartu Kaca Gelap, Liquid Glass, Polaroid, dan Piringan Vinyl',
      altEn: 'OmniSphere 9:16 Music Poster Editor showing Dark Glass, Liquid Glass, Polaroid, and Vinyl card styles',
      captionId:
        'Editor Poster Musik 9:16 untuk menyusun kartu lagu di atas foto atau video dengan pilihan gaya Liquid Glass, Kaca Gelap, Polaroid, Vinyl, tipografi, dan warna aksen.',
      captionEn:
        '9:16 Music Poster Editor for composing song cards over photos or videos with Liquid Glass, Dark Glass, Polaroid, and Vinyl styles.',
    },
  ],

  /**
   * Daftar varian APK Android yang tersedia untuk diunduh.
   * Kartu yang `downloadUrl`-nya kosong otomatis disembunyikan di halaman publik.
   */
  apkVariants: [
    {
      id: 'v1-3-1-mediafire',
      shortCode: 'ANDROID APK',
      recommended: true,
      nameId: 'OmniSphere v1.3.1 APK (MediaFire)',
      nameEn: 'OmniSphere v1.3.1 APK (MediaFire)',
      badgesId: ['Rilis Terbaru', 'Android 64-bit'],
      badgesEn: ['Latest Build', 'Android 64-bit'],
      descriptionId:
        'Berkas APK resmi OmniSphere v1.3.1 yang di-hosting di MediaFire (cocok untuk HP Android modern 64-bit / arm64-v8a).',
      descriptionEn:
        'Official OmniSphere v1.3.1 Android APK hosted on MediaFire (for modern 64-bit / arm64-v8a Android devices).',
      version: 'v1.3.1',
      size: '51.85 MB',
      sha256: '',
      downloadUrl: 'https://www.mediafire.com/file/hoi7zlorbajxb9w/OmniSphere-v1.3.1.apk/file',
    },
    {
      id: 'universal',
      shortCode: 'UNIVERSAL',
      recommended: false,
      nameId: 'Universal APK',
      nameEn: 'Universal APK',
      badgesId: ['Cocok untuk semua HP'],
      badgesEn: ['Works on all phones'],
      descriptionId: 'Satu file untuk semua HP Android, ukuran file lebih besar.',
      descriptionEn: 'One file for all Android phones, larger file size.',
      version: '',
      size: '',
      sha256: '',
      downloadUrl: '',
    },
    {
      id: 'armeabi-v7a',
      shortCode: 'armeabi-v7a (7a)',
      recommended: false,
      nameId: 'armeabi-v7a ("7a")',
      nameEn: 'armeabi-v7a ("7a")',
      badgesId: ['32-bit'],
      badgesEn: ['32-bit'],
      descriptionId: 'HP lama 32-bit, pakai hanya jika versi 64-bit gagal terpasang.',
      descriptionEn: 'Older 32-bit phones; use only if the 64-bit build fails to install.',
      version: '',
      size: '',
      sha256: '',
      downloadUrl: '',
    },
  ],
}

export default omnisphereConfig
