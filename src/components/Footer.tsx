import { useEffect, useRef } from 'react'

const BARCODE_HEIGHTS = [32,18,44,24,36,14,48,20,38,16,42,28,34,12,46,22,40,18,36,26,44,14,32,48,20]

export default function Footer() {
  const barcodeRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const bc = barcodeRef.current
    if (!bc) return
    bc.innerHTML = ''
    BARCODE_HEIGHTS.forEach(h => {
      const s = document.createElement('span')
      s.style.height = h + 'px'
      bc.appendChild(s)
    })
  }, [])

  return (
    <footer id="luxury-footer">

      {/* TOP BAR */}
      <div className="ft-topbar reveal">
        <div className="ft-topbar-logo"><em>OH!</em> Stylists</div>
        <div className="ft-topbar-brand">Palma de Mallorca</div>
        <div className="ft-topbar-menu">
          <a href="#hero" className="ft-menu-btn" aria-label="Volver arriba">
            <span></span><span></span>
          </a>
        </div>
      </div>

      {/* CENTERPIECE */}
      <div className="ft-center reveal">
        {/* Deco left */}
        <svg className="ft-deco ft-deco-left" width="80" height="220" viewBox="0 0 80 220" fill="none" stroke="#f5f1e8" strokeWidth=".8">
          <line x1="40" y1="0" x2="40" y2="220"/>
          <circle cx="40" cy="40"  r="14"/>
          <circle cx="40" cy="110" r="6"/>
          <circle cx="40" cy="180" r="20"/>
          <line x1="0"  y1="110" x2="80" y2="110"/>
          <line x1="14" y1="40"  x2="66" y2="40"/>
        </svg>
        {/* Deco right */}
        <svg className="ft-deco ft-deco-right" width="80" height="220" viewBox="0 0 80 220" fill="none" stroke="#f5f1e8" strokeWidth=".8">
          <line x1="40" y1="0" x2="40" y2="220"/>
          <circle cx="40" cy="40"  r="20"/>
          <circle cx="40" cy="110" r="6"/>
          <circle cx="40" cy="180" r="14"/>
          <line x1="0"  y1="110" x2="80" y2="110"/>
          <line x1="14" y1="180" x2="66" y2="180"/>
        </svg>
        {/* Text */}
        <div>
          <div className="ft-title"><em>OH!</em><br />Stylists.</div>
          <span className="ft-subtitle">Artesanía del estilo desde Palma</span>
        </div>
      </div>

      {/* INFO AREA */}
      <div className="ft-info">
        {/* LEFT */}
        <div className="ft-col reveal">
          <div className="ft-col-label">Estudio</div>
          <p className="ft-col-text">
            Av. del Císter #29, Local 1<br />
            Es Secar de la Real<br />
            07010 Palma de Mallorca<br /><br />
            Lun – Sáb · 8:30 – 20:30<br />
            +34 871 030 202
          </p>
        </div>
        {/* CENTER */}
        <div className="ft-col ft-col-center reveal d1">
          <span className="ft-by-label">Desarrollado por</span>
          <img src="/lessio-logo.png" alt="Lessio AI" className="ft-by-logo" />
          <span className="ft-by-name">Patrick Montiel</span>
        </div>
        {/* RIGHT */}
        <div className="ft-col ft-col-right reveal d2">
          <div className="ft-barcode" ref={barcodeRef}></div>
          <button
            className="ft-back-top"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.2">
              <polyline points="2,8 6,4 10,8"/>
            </svg>
            Back to top
          </button>
        </div>
      </div>

      {/* BOTTOM */}
      <div className="ft-bottom">
        <span className="ft-copy">© 2025 Oh! Stylists · Palma de Mallorca · Todos los derechos reservados</span>
        <div className="ft-bottom-links">
          <a href="#">Privacidad</a>
          <a href="#">Cookies</a>
        </div>
      </div>

    </footer>
  )
}
