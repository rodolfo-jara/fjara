import './Contact.css'
import { FaEnvelope, FaUser, FaCommentDots } from 'react-icons/fa'

export default function Contact() {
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

        <form className="contact-form">
          
          <div className="input-group">
            <FaUser />
            <input type="text" placeholder="Tu nombre" required />
          </div>

          <div className="input-group">
            <FaEnvelope />
            <input type="email" placeholder="Tu correo" required />
          </div>

          <div className="input-group textarea">
            <FaCommentDots />
            <textarea placeholder="Cuéntame sobre tu proyecto..." required />
          </div>

          <button type="submit" className="contact-btn">
            Enviar mensaje
          </button>

        </form>

      </div>
    </section>
  )
}
