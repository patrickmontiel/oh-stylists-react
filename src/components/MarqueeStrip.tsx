const items = [
  'Corte Caballero',
  'Barbería Premium',
  'Mechas & Color',
  'Keratina',
  'Corte y Secado',
  '45 años de experiencia',
  'Palma de Mallorca',
]

export default function MarqueeStrip() {
  // Duplicate items for seamless loop (matches original JS: track.innerHTML += track.innerHTML)
  const allItems = [...items, ...items, ...items, ...items]

  return (
    <div className="marquee-wrap">
      <div className="marquee-track">
        {allItems.map((item, i) => (
          <span key={i} className="marquee-item">
            {item} <span className="dot"></span>
          </span>
        ))}
      </div>
    </div>
  )
}
