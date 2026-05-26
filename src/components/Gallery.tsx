import { useEffect, useRef, useState } from 'react'

const ScissorsSVG = () => (
  <svg className="gallery-icon" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#8a7f74" strokeWidth="1">
    <circle cx="6" cy="6" r="3"/>
    <circle cx="6" cy="18" r="3"/>
    <line x1="20" y1="4" x2="8.12" y2="15.88"/>
    <line x1="14.47" y1="14.48" x2="20" y2="20"/>
    <line x1="8.12" y1="8.12" x2="12" y2="12"/>
  </svg>
)

export default function Gallery() {
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const lightboxRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  const items = Array.from({ length: 8 }, (_, i) => i)

  return (
    <>
      <section id="gallery">
        <div className="container">
          <div className="gallery-header">
            <div>
              <p className="eyebrow reveal">Nuestro trabajo</p>
              <h2 className="display reveal d1" style={{ fontSize: 'clamp(48px,6vw,80px)' }}>Galería.</h2>
            </div>
            <a
              href="https://www.instagram.com/ohpalma/"
              target="_blank"
              rel="noopener noreferrer"
              className="reveal d1"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '13px',
                color: 'var(--muted)',
                letterSpacing: '.05em',
                textTransform: 'uppercase',
                borderBottom: '1px solid var(--border)',
                paddingBottom: '4px',
                transition: 'color .2s,border-color .2s',
              }}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="2" y="2" width="20" height="20" rx="5"/>
                <circle cx="12" cy="12" r="4.5"/>
                <circle cx="17.5" cy="6.5" r=".5" fill="currentColor"/>
              </svg>
              @ohpalma
            </a>
          </div>

          {/* Behold.so Instagram feed widget */}
          <div id="behold-widget-TU_WIDGET_ID"></div>

          {/* Fallback masonry */}
          <div className="masonry" id="masonry">
            {items.map((i) => (
              <a
                key={i}
                className="masonry-item"
                href="https://www.instagram.com/ohpalma/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="masonry-ph">
                  <ScissorsSVG />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <div
        id="lightbox"
        ref={lightboxRef}
        className={lightboxOpen ? 'open' : ''}
        onClick={(e) => { if (e.target === lightboxRef.current) setLightboxOpen(false) }}
      >
        <div className="lb-inner">
          <span className="lb-close" onClick={() => setLightboxOpen(false)}>Cerrar ✕</span>
          <div className="lb-ph">[ imagen galería ]</div>
        </div>
      </div>
    </>
  )
}
