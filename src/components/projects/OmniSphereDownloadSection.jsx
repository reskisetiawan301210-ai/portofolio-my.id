import React, { useState } from 'react'
import { useLanguage } from '../../context/LanguageContext'
import omnisphereConfig from '../../config/omnisphereConfig'
import './OmniSphereDownloadSection.css'

function OmniSphereDownloadSection() {
  const { lang } = useLanguage()
  const isEn = lang === 'EN'
  const [copiedId, setCopiedId] = useState(null)

  const { downloadMode, inviteUrl, releaseVersion, apkVariants } = omnisphereConfig
  const availableVariants = (apkVariants || []).filter(
    (item) => typeof item.downloadUrl === 'string' && item.downloadUrl.trim().length > 0
  )

  const handleCopySha = async (variantId, sha) => {
    if (!sha) return
    try {
      await navigator.clipboard.writeText(sha)
      setCopiedId(variantId)
      setTimeout(() => setCopiedId(null), 2000)
    } catch {
      // Clipboard API unavailable in restricted context
    }
  }

  return (
    <section
      id="unduh-omnisphere"
      className="omni-download-section"
      aria-labelledby="omni-download-heading"
    >
      <div className="detail-card omni-download-card">
        <div className="omni-download-head">
          <div>
            <span className="omni-download-eyebrow">
              {isEn ? 'ANDROID APK DISTRIBUTION' : 'UNDUHAN APLIKASI ANDROID'}
            </span>
            <h2 id="omni-download-heading" className="omni-download-title">
              {isEn ? 'Download OmniSphere (Android)' : 'Unduh OmniSphere (Android)'}
            </h2>
          </div>
          {releaseVersion && (
            <span className="omni-version-badge">
              {isEn ? `Version ${releaseVersion}` : `Versi ${releaseVersion}`}
            </span>
          )}
        </div>

        <p className="omni-download-intro">
          {isEn
            ? 'Choose the APK build that matches your Android device architecture. APK files are hosted externally (e.g. GitHub Releases) with SHA-256 verification.'
            : 'Pilih versi APK yang sesuai dengan perangkat Android Anda. Berkas APK di-hosting di luar situs ini (misalnya GitHub Releases) lengkap dengan verifikasi SHA-256.'}
        </p>

        {/* Mode Undangan vs Unduh Langsung */}
        {downloadMode === 'invite' ? (
          <div className="omni-invite-box">
            {inviteUrl && inviteUrl.trim().length > 0 ? (
              <>
                <p className="omni-invite-text">
                  {isEn
                    ? 'OmniSphere Android builds are currently distributed via access request.'
                    : 'Unduhan APK OmniSphere saat ini dibagikan melalui permintaan akses.'}
                </p>
                <a
                  href={inviteUrl}
                  target={inviteUrl.startsWith('http') ? '_blank' : undefined}
                  rel={inviteUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="external-live-btn"
                >
                  <span>{isEn ? 'Request Access' : 'Minta Akses'}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </>
            ) : (
              <div className="omni-coming-soon-box" role="status">
                <span className="omni-coming-badge">
                  {isEn ? 'Coming soon' : 'Segera hadir'}
                </span>
                <p>
                  {isEn
                    ? 'Access request link will be available here soon.'
                    : 'Tautan permintaan akses akan tersedia di sini segera.'}
                </p>
              </div>
            )}
          </div>
        ) : availableVariants.length > 0 ? (
          <div className="omni-apk-grid">
            {availableVariants.map((variant) => {
              const badges = isEn ? variant.badgesEn : variant.badgesId
              const name = isEn ? variant.nameEn : variant.nameId
              const desc = isEn ? variant.descriptionEn : variant.descriptionId
              const ver = variant.version || releaseVersion

              return (
                <article
                  key={variant.id}
                  className={`omni-apk-card ${variant.recommended ? 'omni-apk-recommended' : ''}`}
                >
                  <div className="omni-apk-top">
                    <div className="omni-apk-badges">
                      {(badges || []).map((badge) => (
                        <span
                          key={badge}
                          className={`omni-apk-badge ${variant.recommended ? 'badge-primary' : 'badge-neutral'}`}
                        >
                          {badge}
                        </span>
                      ))}
                    </div>
                    <h3 className="omni-apk-name">{name}</h3>
                    <p className="omni-apk-desc">{desc}</p>
                  </div>

                  <div className="omni-apk-meta">
                    {ver && (
                      <div className="omni-meta-row">
                        <span className="omni-meta-label">{isEn ? 'Version' : 'Versi'}</span>
                        <span className="omni-meta-value">{ver}</span>
                      </div>
                    )}
                    {variant.size && (
                      <div className="omni-meta-row">
                        <span className="omni-meta-label">{isEn ? 'Size' : 'Ukuran'}</span>
                        <span className="omni-meta-value">{variant.size}</span>
                      </div>
                    )}
                    {variant.sha256 && (
                      <div className="omni-sha-block">
                        <div className="omni-sha-header">
                          <span className="omni-meta-label">SHA-256</span>
                          <button
                            type="button"
                            className="omni-copy-btn"
                            onClick={() => handleCopySha(variant.id, variant.sha256)}
                          >
                            {copiedId === variant.id
                              ? isEn
                                ? 'Copied'
                                : 'Disalin'
                              : isEn
                                ? 'Copy'
                                : 'Salin'}
                          </button>
                        </div>
                        <code className="omni-sha-code">{variant.sha256}</code>
                      </div>
                    )}
                  </div>

                  <a
                    href={variant.downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`omni-download-btn ${variant.recommended ? 'btn-primary' : 'btn-secondary'}`}
                  >
                    <span>{isEn ? 'Download APK' : 'Unduh APK'}</span>
                    <span aria-hidden="true">↓</span>
                  </a>
                </article>
              )
            })}
          </div>
        ) : (
          <div className="omni-coming-soon-box" role="status">
            <span className="omni-coming-badge">
              {isEn ? 'Coming soon' : 'Segera hadir'}
            </span>
            <p>
              {isEn
                ? 'Public Android APK links (Universal, arm64-v8a, and armeabi-v7a) with file sizes and SHA-256 checksums will appear here once published.'
                : 'Tautan unduh APK Android publik (Universal, arm64-v8a, dan armeabi-v7a) beserta ukuran berkas dan SHA-256 akan tampil di sini setelah rilis dipublikasikan.'}
            </p>
          </div>
        )}

        {/* Panduan Pilih Arsitektur HP */}
        <div className="omni-guide-callout">
          <h3 className="omni-guide-title">
            {isEn
              ? 'Not sure which phone you have? Choose Universal.'
              : 'Tidak yakin HP-mu yang mana? Pilih Universal.'}
          </h3>
          <p className="omni-guide-sub">
            {isEn
              ? 'How to check your Android CPU architecture:'
              : 'Cara memeriksa jenis arsitektur HP Android:'}
          </p>
          <ul className="omni-guide-list">
            <li>
              {isEn
                ? 'Most Android phones released from 2017 onward use 64-bit (arm64-v8a / "8a"). Older entry-level phones may use 32-bit (armeabi-v7a / "7a").'
                : 'Kebanyakan HP Android keluaran 2017 ke atas memakai 64-bit (arm64-v8a / "8a"). HP lama tertentu memakai 32-bit (armeabi-v7a / "7a").'}
            </li>
            <li>
              {isEn
                ? 'Open Settings -> About Phone -> Processor / CPU details, or check the "ABI" / "Instruction Sets" field in an app like Device Info HW or CPU-Z.'
                : 'Buka Pengaturan HP -> Tentang Ponsel -> Informasi prosesor/CPU, atau periksa kolom "ABI" / "Instruction Sets" di aplikasi seperti Device Info HW atau CPU-Z.'}
            </li>
            <li>
              {isEn
                ? 'If you prefer not to check, choose the Universal build—it installs across both 64-bit and 32-bit Android phones.'
                : 'Jika tidak ingin repot memeriksa, pilih versi Universal karena cocok untuk HP Android 64-bit maupun 32-bit.'}
            </li>
          </ul>
        </div>

        {/* Petunjuk Pemasangan APK */}
        <div className="omni-install-guide">
          <h3 className="omni-guide-title">
            {isEn ? 'Installation Guide (Android)' : 'Petunjuk Pemasangan di Android'}
          </h3>
          <ol className="omni-install-steps">
            <li>
              <strong>{isEn ? 'Download via Google Chrome:' : 'Unduh lewat Chrome:'}</strong>{' '}
              {isEn
                ? 'Use Google Chrome on your Android phone so the APK download completes reliably and is easy to locate.'
                : 'Gunakan Google Chrome di HP Android agar berkas APK terunduh stabil dan mudah ditemukan.'}
            </li>
            <li>
              <strong>
                {isEn ? 'Open from the download notification:' : 'Buka berkas dari notifikasi unduhan:'}
              </strong>{' '}
              {isEn
                ? 'Swipe down the top notification shade and tap the downloaded .apk file, or open Chrome -> three-dot menu -> Downloads -> tap the OmniSphere APK.'
                : 'Tarik bilah notifikasi atas lalu ketuk notifikasi unduhan .apk, atau buka Chrome -> menu titik tiga -> Download/Unduhan -> ketuk berkas APK OmniSphere.'}
            </li>
            <li>
              <strong>
                {isEn
                  ? 'Allow installing from unknown sources:'
                  : 'Izinkan pemasangan dari sumber tidak dikenal:'}
              </strong>{' '}
              {isEn
                ? 'When prompted by Android, enable "Allow from this source" specifically for the app used to open the APK (such as Chrome or Files).'
                : 'Saat Android meminta izin, aktifkan "Izinkan dari sumber ini" untuk aplikasi yang dipakai membuka berkas (misalnya Chrome atau File Manager/Files).'}
            </li>
            <li>
              <strong>
                {isEn
                  ? 'Play Protect warning is normal:'
                  : 'Peringatan Google Play Protect itu normal:'}
              </strong>{' '}
              {isEn
                ? 'Because the APK is distributed outside the Google Play Store, Play Protect may show a notice. Tap "More details" -> "Install anyway" after verifying the download came from this official page.'
                : 'Karena APK dipasang di luar Google Play Store, peringatan Play Protect wajar muncul. Ketuk "Detail selengkapnya" -> "Tetap instal" setelah memastikan berkas berasal dari tautan resmi di halaman ini.'}
            </li>
          </ol>
        </div>
      </div>
    </section>
  )
}

export default OmniSphereDownloadSection
