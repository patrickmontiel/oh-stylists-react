export default function Bio() {
  return (
    <section id="bio" style={{ paddingTop: '80px', paddingBottom: '0' }}>
      <div className="container">
        <div className="bio-label-row">
          <p className="eyebrow">El maestro detrás</p>
          <div className="bio-label-line"></div>
        </div>
      </div>
      {/* full-bleed grid */}
      <div className="bio-full-grid">
        {/* LEFT: photo */}
        <div className="bio-photo-col reveal">
          <img src="/jesus-machado.png" alt="Jesús Machado — OH! Stylists" className="bio-photo" />
        </div>
        {/* RIGHT: content */}
        <div className="bio-content-col">
          <h2 className="bio-name reveal">
            <span className="italic">Jesús</span><br />Machado.
          </h2>
          <div className="bio-stat-solo reveal d1">
            <span className="stat-num">45+</span>
            <span className="stat-label">Años de experiencia</span>
          </div>

          {/* Credentials grouped */}
          <div className="creds reveal d2">
            <div className="cred-group">
              <div className="cred-group-title">Hollywood &amp; Cine</div>
              <div className="cred-item"><span className="cred-dot"></span>Make-Up Artist — Ben Nye, Los Ángeles, EE.UU.</div>
              <div className="cred-item"><span className="cred-dot"></span>Make-Up Artist — MGM &amp; Paramount Pictures, Los Ángeles, EE.UU.</div>
              <div className="cred-item"><span className="cred-dot"></span>Colaborador de Kevyn Aucoin, maestro del maquillaje estadounidense</div>
              <div className="cred-item"><span className="cred-dot"></span>Caracterizador Jefe — RTVE, Antena 3, Canal Nou</div>
            </div>
            <div className="cred-group">
              <div className="cred-group-title">Maestros &amp; Formación</div>
              <div className="cred-item"><span className="cred-dot"></span>Maestro Industrial de Peluquería</div>
              <div className="cred-item"><span className="cred-dot"></span>Maestro Artesano del Consell Balear</div>
              <div className="cred-item"><span className="cred-dot"></span>Discípulo de Eulogio Núñez, Jean Pierre Alexandre, Klaus Peter Ochs, Jean-Marc Maniatis y Vidal Sassoon</div>
            </div>
            <div className="cred-group">
              <div className="cred-group-title">Reconocimientos</div>
              <div className="cred-item"><span className="cred-dot cred-dot--gold"></span>Campeón de España — Peluquería Masculina</div>
              <div className="cred-item"><span className="cred-dot cred-dot--gold"></span>Peine de Oro de Bellina</div>
              <div className="cred-item"><span className="cred-dot cred-dot--gold"></span>Rosa de Oro de París</div>
              <div className="cred-item"><span className="cred-dot cred-dot--gold"></span>Director del Equipo Nacional de Peluquería Femenina de España</div>
              <div className="cred-item"><span className="cred-dot cred-dot--gold"></span>Presidente — Asociación Peluqueros del Mundo Madrid</div>
              <div className="cred-item"><span className="cred-dot cred-dot--gold"></span>Reconocimientos en el ámbito cinematográfico y teatral</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
