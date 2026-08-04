import './Hero.css'
import profileImg from '../../assets/fjara.png'
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa'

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

const STATS = [
  { value: '2+', label: 'AÑOS EXP.' },
  { value: '4+', label: 'PROYECTOS' }, // TODO: ajustar al número real de proyectos en tu portafolio
  { value: '6+', label: 'CERTIFICACIONES' },
]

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
            Desarrollador Web Junior enfocado en crear aplicaciones modernas,
            eficientes y escalables. Me gusta construir soluciones
            limpias usando Java, .NET, Spring Boot y buenas prácticas.
          </p>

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

      {/* STATS */}
      <div className="hero-stats">
        {STATS.map(({ value, label }) => (
          <div className="stat-card" key={label}>
            <h2>{value}</h2>
            <span>{label}</span>
          </div>
        ))}
      </div>

    </section>
  )
}