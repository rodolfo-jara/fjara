import './Hero.css'
import profileImg from '../../assets/fjara.webp'
import { FaGithub, FaLinkedin, FaWhatsapp, FaJava, FaArrowRight } from 'react-icons/fa'
import { SiSpringboot, SiPostgresql, SiDocker } from 'react-icons/si'
import { TbApi } from 'react-icons/tb'

const SOCIALS = [
  {
    icon: FaGithub,
    href: 'https://github.com/tuusuario', // TODO: reemplazar con tu usuario real
    label: 'GitHub',
  },
  {
    icon: FaLinkedin,
    href: 'https://linkedin.com/in/tuusuario', // TODO: reemplazar con tu perfil real
    label: 'LinkedIn',
  },
  {
    icon: FaWhatsapp,
    href: 'https://wa.me/51974348854', // actualizado con tu número del CV
    label: 'WhatsApp',
  },

]

// Tecnologías principales (la lista completa está en la sección Tecnologías).
// color: color de marca que aparece, aclarado, al pasar el mouse.
const STACK = [
  { name: 'Java', icon: FaJava, color: '#ED8B00' },
  { name: 'Spring Boot', icon: SiSpringboot, color: '#6DB33F' },
  { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1' },
  { name: 'Docker', icon: SiDocker, color: '#2496ED' },
  { name: 'APIs REST', icon: TbApi, color: '#94A3B8' },
]

export default function Hero() {
  return (
    <section className="hero" id="inicio">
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
            Estudio Ingeniería de Sistemas en la UPC y me enfoco en backend
            con Java y Spring Boot. También hago web con React y Next.js,
            y apps móviles con Flutter.
          </p>

          <div className="hero-actions">
            <a href="#proyectos" className="hero-btn hero-btn--primary">
              Ver proyectos <FaArrowRight aria-hidden="true" />
            </a>
            <a href="#contact" className="hero-btn hero-btn--ghost">
              Contactar
            </a>
          </div>

          <div className="hero-socials">
            {SOCIALS.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Perfil de ${label} de Fausto Jara`}
                title={label}
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>

      </div>

      {/* STACK PRINCIPAL */}
      <div className="hero-stack">
        <p className="hero-stack-label" id="hero-stack-label">Stack principal</p>
        <ul className="hero-stack-list" aria-labelledby="hero-stack-label">
          {STACK.map(({ name, icon: Icon, color }) => (
            <li key={name} style={{ '--brand': color }}>
              <Icon aria-hidden="true" />
              <span>{name}</span>
            </li>
          ))}
        </ul>
      </div>

    </section>
  )
}