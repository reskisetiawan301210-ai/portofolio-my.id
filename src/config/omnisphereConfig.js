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

  /** Versi rilis publik (contoh: 'v1.0.3'), isi saat APK dirilis */
  releaseVersion: '',

  /** Tautan video demo (MP4 langsung atau URL YouTube), biarkan kosong jika belum tersedia */
  demoVideoUrl: '',

  /** Galeri tangkapan layar asli OmniSphere */
  screenshots: [
    {
      id: 'home',
      src: '/images/projects/omnisphere-home.webp',
      fallbackSrc: '/images/projects/omnisphere-home.jpg',
      width: 460,
      height: 1024,
      altId: 'Tangkapan layar Beranda aplikasi pemutar musik Android OmniSphere dengan Mini Player dan Liquid Glass Dock',
      altEn: 'Home screen screenshot of OmniSphere Android music player featuring Mini Player and Liquid Glass Dock',
      captionId: 'Tampilan Beranda OmniSphere dengan Mini Player dan Liquid Glass Dock',
      captionEn: 'OmniSphere Home screen with Mini Player and Liquid Glass Dock',
    },
  ],

  /**
   * Daftar 3 varian APK Android (tanpa x86_64).
   * Isi `downloadUrl`, `size`, `sha256`, dan `version` setelah mengunggah APK ke GitHub Releases.
   * Kartu yang `downloadUrl`-nya kosong tidak akan ditampilkan ke publik.
   */
  apkVariants: [
    {
      id: 'universal',
      shortCode: 'UNIVERSAL',
      recommended: true,
      nameId: 'Universal APK',
      nameEn: 'Universal APK',
      badgesId: ['Disarankan', 'Cocok untuk semua HP'],
      badgesEn: ['Recommended', 'Works on all phones'],
      descriptionId: 'Satu file untuk semua HP Android, ukuran file lebih besar.',
      descriptionEn: 'One file for all Android phones, larger file size.',
      version: '',
      size: '',
      sha256: '',
      downloadUrl: '',
    },
    {
      id: 'arm64-v8a',
      shortCode: 'arm64-v8a (8a)',
      recommended: false,
      nameId: 'arm64-v8a ("8a")',
      nameEn: 'arm64-v8a ("8a")',
      badgesId: ['64-bit'],
      badgesEn: ['64-bit'],
      descriptionId: 'HP Android modern (kebanyakan keluaran 2017 ke atas), 64-bit, lebih cepat dan lancar.',
      descriptionEn: 'Modern Android phones (most released from 2017 onward), 64-bit, faster and smoother.',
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
      descriptionId: 'HP lama 32-bit, pakai hanya jika versi 8a gagal terpasang.',
      descriptionEn: 'Older 32-bit phones; use only if the 8a build fails to install.',
      version: '',
      size: '',
      sha256: '',
      downloadUrl: '',
    },
  ],
}

export default omnisphereConfig
