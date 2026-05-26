import { useState, useEffect } from 'react'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <nav id="nav" className={scrolled ? 'scrolled' : ''}>
        <a className="nav-logo" href="#hero"><em>OH!</em> Stylists</a>
        <ul className="nav-links">
          <li><a href="#services">Servicios</a></li>
          <li><a href="#bio">Bio</a></li>
          <li><a href="#gallery">Galería</a></li>
          <li><a href="#sede">Sede</a></li>
        </ul>
        <a className="btn btn-pill" href="https://cal.com/ohstylists" target="_blank" rel="noopener noreferrer">Reservar</a>
        <div className="nav-hamburger" id="hamburger" onClick={() => setMenuOpen(true)}>
          <span></span><span></span><span></span>
        </div>
      </nav>

      <div className={`mobile-menu${menuOpen ? ' open' : ''}`} id="mobile-menu">
        <span className="mobile-close" onClick={closeMenu}>✕</span>
        <a href="#services" className="mm-link" onClick={closeMenu}>Servicios</a>
        <a href="#bio" className="mm-link" onClick={closeMenu}>Bio</a>
        <a href="#gallery" className="mm-link" onClick={closeMenu}>Galería</a>
        <a href="#sede" className="mm-link" onClick={closeMenu}>Sede</a>
        <a className="btn btn-ink" href="https://cal.com/ohstylists" target="_blank" rel="noopener noreferrer" style={{ marginTop: '16px' }}>Reservar Cita</a>
      </div>
    </>
  )
}
