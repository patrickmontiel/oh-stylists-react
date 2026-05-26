export default function Hero() {
  return (
    <section id="hero">
      {/* LEFT: text */}
      <div className="hero-left">
        <div className="hero-inner">
          <div className="hero-headline reveal">
            <span className="oh">OH!</span><br />Stylists.
          </div>
          <p className="hero-by reveal d1">by Jesús Machado</p>
          <div className="hero-sub-row">
            <p className="hero-tagline reveal d2">
              Técnicas depuradas en los salones más exigentes del mundo.
            </p>
            <div className="hero-ctas reveal d3">
              <a className="btn btn-ink" href="https://cal.com/ohstylists" target="_blank" rel="noopener noreferrer">Reservar Cita</a>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT: photo + stamp */}
      <div className="hero-right">
        <img src="/hero-barber.png" alt="Jesús Machado en acción" className="hero-photo" />
      </div>
    </section>
  )
}
