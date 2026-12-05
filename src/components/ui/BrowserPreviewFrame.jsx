import React, { useState } from 'react'
import NexusConceptVisual from './NexusConceptVisual'
import './BrowserPreviewFrame.css'

function BrowserPreviewFrame({
  title,
  imageSrc,
  fallbackSrc,
  alt,
  imgWidth = 1440,
  imgHeight = 900,
  isConcept = false,
  mediaStyle = 'browser',
  loading = 'lazy',
  fetchPriority,
  aspectRatio = '16/10',
  minHeight = '220px',
  className = '',
  children,
}) {
  const [hasError, setHasError] = useState(false)

  const showImage = Boolean(imageSrc) && !hasError
  const isWebp = typeof imageSrc === 'string' && imageSrc.endsWith('.webp')
  const imgFallback = fallbackSrc || imageSrc

  if (mediaStyle === 'mobile') {
    return (
      <div
        className={`browser-preview-frame media-style-mobile ${className}`}
        style={{ aspectRatio, minHeight }}
      >
        <div className="mobile-stage-backdrop">
          {showImage ? (
            <div className="mobile-device-shell">
              <picture>
                {isWebp && <source srcSet={imageSrc} type="image/webp" />}
                <img
                  src={imgFallback}
                  alt={alt || `Tangkapan layar ${title}`}
                  width={imgWidth}
                  height={imgHeight}
                  loading={loading}
                  fetchPriority={fetchPriority}
                  decoding={loading === 'eager' ? 'sync' : 'async'}
                  className="mobile-device-img"
                  onError={() => setHasError(true)}
                />
              </picture>
            </div>
          ) : (
            <div className="browser-fallback-canvas">
              <div className="canvas-center-content">
                <div className="canvas-monogram">
                  {title ? title.slice(0, 2).toUpperCase() : 'PR'}
                </div>
                <h4 className="canvas-title">{title}</h4>
              </div>
            </div>
          )}
        </div>
      </div>
    )
  }

  if (mediaStyle === 'photo') {
    return (
      <div
        className={`browser-preview-frame media-style-photo ${className}`}
        style={{ aspectRatio, minHeight }}
      >
        <div className="photo-stage-canvas">
          {showImage ? (
            <picture>
              {isWebp && <source srcSet={imageSrc} type="image/webp" />}
              <img
                src={imgFallback}
                alt={alt || `Foto ${title}`}
                width={imgWidth}
                height={imgHeight}
                loading={loading}
                fetchPriority={fetchPriority}
                decoding={loading === 'eager' ? 'sync' : 'async'}
                className="photo-stage-img"
                onError={() => setHasError(true)}
              />
            </picture>
          ) : (
            <div className="browser-fallback-canvas">
              <div className="canvas-center-content">
                <div className="canvas-monogram">
                  {title ? title.slice(0, 2).toUpperCase() : 'PR'}
                </div>
                <h4 className="canvas-title">{title}</h4>
              </div>
            </div>
          )}
        </div>
      </div>
    )
  }

  return (
    <div
      className={`browser-preview-frame ${className}`}
      style={{ aspectRatio, minHeight }}
    >
      {/* Top Browser Bar: tipis dengan tiga titik kontrol tanpa URL palsu */}
      <div className="browser-top-bar" aria-hidden="true">
        <div className="browser-dots">
          <span className="dot dot-close"></span>
          <span className="dot dot-minimize"></span>
          <span className="dot dot-expand"></span>
        </div>
      </div>

      {/* Screen Canvas / Media Body */}
      <div className="browser-screen-canvas">
        {children ? (
          children
        ) : showImage ? (
          <div className="browser-screen-media">
            <picture>
              {isWebp && <source srcSet={imageSrc} type="image/webp" />}
              <img
                src={imgFallback}
                alt={alt || `Tangkapan layar ${title}`}
                width={imgWidth}
                height={imgHeight}
                loading={loading}
                fetchPriority={fetchPriority}
                decoding={loading === 'eager' ? 'sync' : 'async'}
                className="browser-preview-img"
                onError={() => setHasError(true)}
              />
            </picture>
          </div>
        ) : isConcept ? (
          <NexusConceptVisual />
        ) : (
          <div className="browser-fallback-canvas">
            <div className="canvas-center-content">
              <div className="canvas-monogram">
                {title ? title.slice(0, 2).toUpperCase() : 'PR'}
              </div>
              <h4 className="canvas-title">{title}</h4>
              <div className="canvas-accent-line"></div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default BrowserPreviewFrame
