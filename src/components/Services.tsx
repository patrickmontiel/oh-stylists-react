export default function Services() {
  return (
    <section id="services">
      <div className="container">
        <div className="services-top">
          <div>
            <h2 className="display reveal" style={{ fontSize: 'clamp(48px,6vw,80px)' }}>Servicios.</h2>
          </div>
        </div>
        <div className="services-grid">
          <div className="service-card reveal">
            <div className="service-num">01</div>
            <div className="service-name">Corte Caballero</div>
            <p className="service-desc">Personalizado con técnica artesanal, acabado navaja, masaje de cuero cabelludo y toalla caliente.</p>
            <span className="service-tag">Barbería</span>
          </div>
          <div className="service-card reveal d1">
            <div className="service-num">02</div>
            <div className="service-name">Corte y Secado Damas</div>
            <p className="service-desc">Diagnóstico capilar, corte de precisión y secado profesional adaptado a cada tipo de cabello.</p>
            <span className="service-tag">Estilismo</span>
          </div>
          <div className="service-card reveal d2">
            <div className="service-num">03</div>
            <div className="service-name">Alisado Permanente</div>
            <p className="service-desc">Keratina de alta gama, libre de formaldehído. Liso duradero y natural sin dañar la fibra.</p>
            <span className="service-tag">Tratamiento</span>
          </div>
          <div className="service-card reveal">
            <div className="service-num">04</div>
            <div className="service-name">Barbería</div>
            <p className="service-desc">Perfilado y diseño de barba con navaja de filo recto. Vapor caliente y aceites de acabado premium.</p>
            <span className="service-tag">Barbería</span>
          </div>
          <div className="service-card reveal d1">
            <div className="service-num">05</div>
            <div className="service-name">Mechas</div>
            <p className="service-desc">Balayage, californiano, babylights — técnicas manuales adaptadas a tu tono y estructura natural.</p>
            <span className="service-tag">Color</span>
          </div>
          <div className="service-card reveal d2">
            <div className="service-num">06</div>
            <div className="service-name">Color</div>
            <p className="service-desc">Coloración completa con productos de máximo respeto capilar. Diagnóstico de tono y porosidad incluido.</p>
            <span className="service-tag">Color</span>
          </div>
        </div>
      </div>
    </section>
  )
}
