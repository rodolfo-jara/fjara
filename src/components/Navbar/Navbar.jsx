import './Navbar.css'
import { useState, useEffect, useRef } from 'react';

const LINKS = [
  { id: 'sobre-mi', label: 'Sobre mí' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'tecnologias', label: 'Tecnologías' },
  { id: 'contact', label: 'Contacto' },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState(LINKS[0].id);
  const progressRef = useRef(null);

  // Función para manejar el clic en el logo (solo hará algo en móvil)
  const toggleMenu = () => {
    if (window.innerWidth <= 768) {
      setIsOpen(!isOpen);
    }
  };

  const closeMenu = () => setIsOpen(false);

  useEffect(() => {
    let frame = null

    const update = () => {
      frame = null
      const { scrollY, innerHeight } = window
      const maxScroll = document.documentElement.scrollHeight - innerHeight

      setScrolled(scrollY > 30)

      // Barra de progreso: se actualiza directo en el DOM para no re-renderizar en cada scroll
      if (progressRef.current) {
        const progress = maxScroll > 0 ? Math.min(scrollY / maxScroll, 1) : 0
        progressRef.current.style.transform = `scaleX(${progress})`
      }

      // Sección activa: la última cuyo inicio ya pasó el primer tercio de la pantalla
      let current = LINKS[0].id
      for (const { id } of LINKS) {
        const section = document.getElementById(id)
        if (section && section.getBoundingClientRect().top <= innerHeight * 0.35) {
          current = id
        }
      }
      // Al llegar al final de la página, se marca la última sección
      if (maxScroll > 0 && scrollY >= maxScroll - 4) {
        current = LINKS[LINKS.length - 1].id
      }
      setActiveId(current)
    }

    const onScroll = () => {
      if (frame === null) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame !== null) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <>
      <div className="scroll-progress" aria-hidden="true">
        <div className="scroll-progress-bar" ref={progressRef} />
      </div>

      <nav className={`navbar-container ${scrolled ? 'scrolled' : ''}`}>
        <div className="navbar-content">

          {/* Logo: La clase 'is-mobile-toggle' solo hará efectos en el CSS de móvil */}
          <div
            className={`logo-section ${isOpen ? 'active-logo' : ''} is-mobile-toggle`}
            onClick={toggleMenu}
          >
            <div className="logo-box">
              {/* Solo mostramos la X si está abierto Y es móvil */}
              {isOpen ? '✕' : 'F'}
            </div>
            <span className="logo-name">FAUSTO JARA</span>
          </div>

          <ul className={`nav-links ${isOpen ? 'is-open' : ''}`}>
            {LINKS.map(({ id, label }) => (
              <li key={id} onClick={closeMenu} className={activeId === id ? 'active' : ''}>
                <a href={`#${id}`} aria-current={activeId === id ? 'location' : undefined}>
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <div className="nav-actions">
            <button className="btn-talk">Descargar CV</button>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
