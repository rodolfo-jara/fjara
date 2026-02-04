import './Navbar.css'
import { useState, useEffect } from 'react';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Función para manejar el clic en el logo (solo hará algo en móvil)
  const toggleMenu = () => {
    if (window.innerWidth <= 768) {
      setIsOpen(!isOpen);
    }
  };

  const closeMenu = () => setIsOpen(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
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
          <li onClick={closeMenu}><a href="#sobre-mi">Sobre mí</a></li>
          <li onClick={closeMenu}><a href="#proyectos">Proyectos</a></li>
          <li onClick={closeMenu}><a href="#tecnologias">Tecnologías</a></li>
          <li onClick={closeMenu}><a href="#contact">Contacto</a></li>
        </ul>

        <div className="nav-actions">
          <button className="btn-talk">Descargar CV</button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
