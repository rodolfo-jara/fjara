import './About.css'
import { TbSchool, TbCode, TbTargetArrow } from 'react-icons/tb'

const HIGHLIGHTS = [
  { icon: TbSchool, label: 'Estudios', value: 'Ingeniería de Sistemas · UPC' },
  { icon: TbCode, label: 'Enfoque', value: 'Backend con Java y Spring Boot' },
  { icon: TbTargetArrow, label: 'Busco', value: 'Un puesto como desarrollador backend' },
]

export default function About() {
  return (
    <section className="about" id="sobre-mi" aria-labelledby="about-title">
      <div className="about-container">

        <header className="about-header">
          <p className="about-kicker">Sobre mí</p>
          <h2 id="about-title">Un poco de mi historia</h2>
        </header>

        <div className="about-body">
          <p>
            Estudio Ingeniería de Sistemas en la UPC y me gusta construir cosas que la
            gente realmente use. Me enfoco en backend con <strong>Java y Spring Boot</strong>:
            he armado APIs REST y proyectos con microservicios. También me muevo en el
            frontend con React y Next.js, y en apps móviles con Flutter, como ContaRUS,
            una app para pequeños negocios.
          </p>
          <p>
            Ahora mismo trabajo en el área comercial de <strong>NTT DATA</strong>, en la
            operación de BBVA. Aunque no es un puesto de desarrollo, me di cuenta de que
            muchas tareas se podían automatizar, así que creé macros en VBA para ahorrar
            tiempo en los procesos del equipo.
          </p>
          <p className="about-goal">
            Lo que busco ahora es dar el salto y trabajar como desarrollador backend.
          </p>
        </div>

        <ul className="about-highlights">
          {HIGHLIGHTS.map(({ icon: Icon, label, value }) => (
            <li key={label}>
              <span className="about-highlight-icon" aria-hidden="true"><Icon /></span>
              <span className="about-highlight-text">
                <span className="about-highlight-label">{label}</span>
                <span className="about-highlight-value">{value}</span>
              </span>
            </li>
          ))}
        </ul>

      </div>
    </section>
  )
}
