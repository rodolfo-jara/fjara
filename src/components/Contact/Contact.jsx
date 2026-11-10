import './Contact.css'
import { useState } from 'react'
import { FaEnvelope, FaWhatsapp, FaLinkedin, FaGithub, FaRegCopy, FaCheck, FaArrowRight } from 'react-icons/fa'

const EMAIL = 'rjaralopez19@gmail.com'

const CHANNELS = [
  {
    icon: FaEnvelope,
    label: 'Correo',
    value: EMAIL,
    href: `mailto:${EMAIL}`,
    action: 'Escribir correo',
    copy: true,
  },
  {
    icon: FaWhatsapp,
    label: 'WhatsApp',
    value: '+51 974 348 854',
    href: 'https://wa.me/51974348854',
    action: 'Abrir chat',
  },
  {
    icon: FaLinkedin,
    label: 'LinkedIn',
    value: 'Fausto Jara',
    href: 'https://linkedin.com/in/tuusuario', // TODO: reemplazar con tu perfil real
    action: 'Ver perfil',
  },
  {
    icon: FaGithub,
    label: 'GitHub',
    value: '@rodolfo-jara',
    href: 'https://github.com/rodolfo-jara',
    action: 'Ver repositorios',
  },
]

export default function Contact() {
  const [copied, setCopied] = useState(false)

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }

  return (
    <section className="contact" id="contact">
      <div className="contact-container">

        <div className="contact-header">
          <h2>Contacto</h2>
          <p>
            ¿Tienes un proyecto en mente o una oportunidad?
            Escríbeme por el medio que prefieras y conversemos.
          </p>
        </div>

        <div className="contact-grid">
          {CHANNELS.map(({ icon: Icon, label, value, href, action, copy }) => {
            const external = href.startsWith('http')
            return (
              <div className="contact-card" key={label}>
                <a
                  className="contact-card-link"
                  href={href}
                  {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
                >
                  <span className="contact-icon"><Icon /></span>
                  <span className="contact-label">{label}</span>
                  <span className="contact-value">{value}</span>
                  <span className="contact-action">
                    {action} <FaArrowRight />
                  </span>
                </a>

                {copy && (
                  <button
                    type="button"
                    className={`copy-btn ${copied ? 'copied' : ''}`}
                    onClick={copyEmail}
                    aria-label="Copiar correo"
                    title={copied ? '¡Copiado!' : 'Copiar correo'}
                  >
                    {copied ? <FaCheck /> : <FaRegCopy />}
                  </button>
                )}
              </div>
            )
          })}
        </div>

        <p className={`copy-toast ${copied ? 'visible' : ''}`} role="status">
          <FaCheck /> Correo copiado al portapapeles
        </p>

      </div>
    </section>
  )
}
