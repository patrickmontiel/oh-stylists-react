export default function Sede() {
  return (
    <section id="sede">
      <div className="container">
        <div className="sede-grid">
          <div>
            <p className="eyebrow reveal">Dónde encontrarnos</p>
            <div className="sede-title reveal d1">OH! Palma.</div>
            <div className="detail reveal d2">
              <svg className="detail-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 21s-7-6.5-7-11a7 7 0 0114 0c0 4.5-7 11-7 11z"/>
                <circle cx="12" cy="10" r="2.5"/>
              </svg>
              <div>
                <div className="detail-main">Av. del Císter #29, Local 1</div>
                <div className="detail-sub">Es Secar de la Real · 07010 Palma de Mallorca</div>
              </div>
            </div>
            <div className="detail reveal d2">
              <svg className="detail-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8 19.79 19.79 0 01.1 1.21 2 2 0 012.11 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14.92z"/>
              </svg>
              <div>
                <div className="detail-main">+34 871 030 202</div>
              </div>
            </div>
            <div className="detail reveal d2">
              <svg className="detail-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12 6 12 12 16 14"/>
              </svg>
              <div>
                <div className="detail-main">Lun – Sáb</div>
                <div className="detail-sub">8:30 – 20:30</div>
              </div>
            </div>
            <div style={{ marginTop: '32px' }} className="reveal d3">
              <a className="btn btn-ink" href="https://maps.google.com/?q=Av+del+Cister+29+Palma+Mallorca" target="_blank" rel="noopener noreferrer">
                Cómo llegar →
              </a>
            </div>
          </div>
          <div className="reveal d1" style={{ width: '100%', overflow: 'hidden', border: '1px solid var(--border)' }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3073.847728974791!2d2.633930274684312!3d39.60811250445937!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x129792b91e21d5ad%3A0xc5e818efbea9c5b7!2sOh*21%20Palma%20-%20Barbers%20%26%20Stylists!5e0!3m2!1ses!2ses!4v1778668205815!5m2!1ses!2ses"
              width="100%"
              height="420"
              style={{ border: '0', display: 'block', filter: 'grayscale(20%)' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="OH! Stylists en Google Maps"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  )
}
