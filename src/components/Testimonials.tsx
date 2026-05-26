export default function Testimonials() {
  return (
    <section id="testimonials">
      <div className="container">
        <div className="testimonials-header">
          <p className="eyebrow reveal">Clientes</p>
          <h2 className="display reveal d1" style={{ fontSize: 'clamp(48px,6vw,80px)' }}>Lo que dicen.</h2>
        </div>
        <div className="testimonials-grid">
          <div className="t-card reveal">
            <div className="t-quote-mark">"</div>
            <p className="t-text">¡Buen sitio! muy bonito y acogedor, Jesús como siempre un profesional como la copa de un pino.</p>
            <div className="t-author">José Antonio Vera</div>
            <div className="t-role">Cliente</div>
          </div>
          <div className="t-card reveal d1">
            <div className="t-quote-mark">"</div>
            <p className="t-text">Nadie como él. Cuida de los suyos como si fueran familia.</p>
            <div className="t-author">Alex Álvarez Alfonso</div>
            <div className="t-role">Cliente habitual</div>
          </div>
          <div className="t-card reveal d2">
            <div className="t-quote-mark">"</div>
            <p className="t-text">¡Sales feliz y guapa! No hay nada más que añadir.</p>
            <div className="t-author">Sasha Malyugina</div>
            <div className="t-role">Clienta</div>
          </div>
        </div>
      </div>
    </section>
  )
}
