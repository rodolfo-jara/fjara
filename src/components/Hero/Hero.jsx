import './Hero.css'
import profileImg from '../../assets/fjara.png'
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa'

export default function Hero() {
  return (
    <section className="hero" id="sobre-mi">
      <div className="hero-container">

        {/* IZQUIERDA - FOTO */}
        <div className="hero-image">
          <img src={profileImg} alt="Foto de Fausto Jara" loading="lazy" />
          <button className="status-button">
  <span className="status-dot"></span>
  Disponible
</button>

        </div>

        {/* DERECHA - TEXTO */}
        <div className="hero-content">
          <h1>
            Hola, soy <span>Fausto Jara</span>
          </h1>

          <p>
            Desarrollador Web enfocado en crear aplicaciones modernas,
            eficientes y escalables. Me gusta construir soluciones
            limpias usando React, .NET y buenas prácticas.
          </p>

<div className="hero-socials">
  <a
    href="https://github.com/tuusuario"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Perfil de GitHub de Fausto Jara"
    title="GitHub"
  >
    <FaGithub />
  </a>

  <a
    href="https://linkedin.com/in/tuusuario"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Perfil de LinkedIn de Fausto Jara"
    title="LinkedIn"
  >
    <FaLinkedin />
  </a>

  <a
    href="https://wa.me/519XXXXXXXX"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Enviar mensaje por WhatsApp a Fausto Jara"
    title="WhatsApp"
  >
    <FaWhatsapp />
  </a>
</div>

        </div>

      </div>

      {/* STATS */}
<div className="hero-stats">
  <div className="stat-card">
    <h2>5+</h2>
    <span>AÑOS EXP.</span>
  </div>

  <div className="stat-card">
    <h2>30+</h2>
    <span>PROYECTOS</span>
  </div>

    <div className="stat-card">
    <h2>30+</h2>
    <span>PROYECTOS</span>
  </div>

    <div className="stat-card">
    <h2>30+</h2>
    <span>PROYECTOS</span>
  </div>
</div>



    </section>
  )
}
