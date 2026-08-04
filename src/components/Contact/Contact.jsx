import './Contact.css'
import { useState } from 'react'
import { FaEnvelope, FaUser, FaCommentDots, FaCheckCircle, FaExclamationCircle } from 'react-icons/fa'

// TODO: reemplaza con tu propio endpoint de Formspree
// 1. Crea una cuenta en https://formspree.io
// 2. Crea un formulario nuevo, te dará una URL tipo https://formspree.io/f/xxxxxxx
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xzeppkbk'

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  function handleChange(e) {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus('sending')

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(e.target),
      })

      if (res.ok) {
        setStatus('success')
        setFormData({ name: '', email: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="contact" id="contact">
      <div className="contact-container">

        <div className="contact-header">
          <h2>Contacto</h2>
          <p>
            ¿Tienes un proyecto en mente o una oportunidad?
            Escríbeme y conversemos.
          </p>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>

          <div className="field-card">
            <label className="field-label" htmlFor="name">
              <FaUser /> Nombre
            </label>
            <input
              id="name"
              type="text"
              name="name"
              placeholder="¿Cómo te llamas?"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="field-card">
            <label className="field-label" htmlFor="email">
              <FaEnvelope /> Correo
            </label>
            <input
              id="email"
              type="email"
              name="email"
              placeholder="tucorreo@ejemplo.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="field-card textarea-card">
            <label className="field-label" htmlFor="message">
              <FaCommentDots /> Mensaje
            </label>
            <textarea
              id="message"
              name="message"
              placeholder="Cuéntame sobre tu proyecto..."
              value={formData.message}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="contact-btn" disabled={status === 'sending'}>
            {status === 'sending' ? 'Enviando...' : 'Enviar mensaje'}
          </button>

          {status === 'success' && (
            <p className="form-feedback success">
              <FaCheckCircle /> ¡Mensaje enviado! Te responderé pronto.
            </p>
          )}

          {status === 'error' && (
            <p className="form-feedback error">
              <FaExclamationCircle /> Hubo un problema. Intenta de nuevo o escríbeme directo a rjaralopez19@gmail.com
            </p>
          )}

        </form>

      </div>
    </section>
  )
}