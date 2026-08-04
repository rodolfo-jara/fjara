import './Projects.css'
import bookstoreImg from '../../assets/bookstore_app_preview.png'
import ratingImg from '../../assets/rating_app_preview.png'
export default function Projects() {
  return (
    <section className="projects" id="proyectos">
      <div className="projects-container">

        <header className="projects-header">
          <h2>Proyectos</h2>
          <p>
            Algunos proyectos donde aplico diseño moderno,
            buenas prácticas y tecnologías actuales.
          </p>
        </header>

        <div className="projects-grid">

          {/* PROYECTO */}
          <article className="project-card">
            <div className="project-image">
              <img src={bookstoreImg} alt="Proyecto 1" />
            </div>

            <div className="project-content">
              <h3>Plataforma de Clases Online</h3>
              <p>
                Sistema web con autenticación, roles,
                consumo de APIs y dashboard moderno.
              </p>

              <div className="project-tech">
                <span>React</span>
                <span>.NET</span>
                <span>SQL Server</span>
              </div>

              <div className="project-actions">
                <a href="#" target="_blank">Demo</a>
                <a href="https://github.com/rodolfo-jara/bookshop" target="_blank">Código</a>
              </div>
            </div>
          </article>
          {/* PROYECTO */}
          <article className="project-card">
            <div className="project-image">
               <img src={ratingImg} alt="Proyecto 1" />
            </div>

            <div className="project-content">
              <h3>Plataforma de Clases Online</h3>
              <p>
                Sistema web con autenticación, roles,
                consumo de APIs y dashboard moderno.
              </p>

              <div className="project-tech">
                <span>React</span>
                <span>.NET</span>
                <span>SQL Server</span>
              </div>

              <div className="project-actions">
                <a href="#" target="_blank">Demo</a>
                <a href="https://github.com/rodolfo-jara/ProyectoSistemaDeCalificaciones" target="_blank">Código</a>
              </div>
            </div>
          </article>{/* PROYECTO */}
          <article className="project-card">
            <div className="project-image">
              <img src="https://assets.justinmind.com/wp-content/uploads/2021/11/web-design-portfolio-templates-eve.png" alt="Proyecto 1" />
            </div>

            <div className="project-content">
              <h3>Plataforma de Clases Online</h3>
              <p>
                Sistema web con autenticación, roles,
                consumo de APIs y dashboard moderno.
              </p>

              <div className="project-tech">
                <span>React</span>
                <span>.NET</span>
                <span>SQL Server</span>
              </div>

              <div className="project-actions">
                <a href="#" target="_blank">Demo</a>
                <a href="#" target="_blank">Código</a>
              </div>
            </div>
          </article>{/* PROYECTO */}
          <article className="project-card">
            <div className="project-image">
              <img src="https://assets.justinmind.com/wp-content/uploads/2021/11/web-design-portfolio-templates-eve.png" alt="Proyecto 1" />
            </div>

            <div className="project-content">
              <h3>Plataforma de Clases Online</h3>
              <p>
                Sistema web con autenticación, roles,
                consumo de APIs y dashboard moderno.
              </p>

              <div className="project-tech">
                <span>React</span>
                <span>.NET</span>
                <span>SQL Server</span>
              </div>

              <div className="project-actions">
                <a href="#" target="_blank">Demo</a>
                <a href="#" target="_blank">Código</a>
              </div>
            </div>
          </article>{/* PROYECTO */}
          <article className="project-card">
            <div className="project-image">
              <img src="https://assets.justinmind.com/wp-content/uploads/2021/11/web-design-portfolio-templates-eve.png" alt="Proyecto 1" />
            </div>

            <div className="project-content">
              <h3>Plataforma de Clases Online</h3>
              <p>
                Sistema web con autenticación, roles,
                consumo de APIs y dashboard moderno.
              </p>

              <div className="project-tech">
                <span>React</span>
                <span>.NET</span>
                <span>SQL Server</span>
              </div>

              <div className="project-actions">
                <a href="#" target="_blank">Demo</a>
                <a href="#" target="_blank">Código</a>
              </div>
            </div>
          </article>{/* PROYECTO */}
          <article className="project-card">
            <div className="project-image">
              <img src="https://assets.justinmind.com/wp-content/uploads/2021/11/web-design-portfolio-templates-eve.png" alt="Proyecto 1" />
            </div>

            <div className="project-content">
              <h3>Plataforma de Clases Online</h3>
              <p>
                Sistema web con autenticación, roles,
                consumo de APIs y dashboard moderno.
              </p>

              <div className="project-tech">
                <span>React</span>
                <span>.NET</span>
                <span>SQL Server</span>
              </div>

              <div className="project-actions">
                <a href="#" target="_blank">Demo</a>
                <a href="#" target="_blank">Código</a>
              </div>
            </div>
          </article>
          {/* COPIA ESTE BLOQUE PARA MÁS PROYECTOS */}

        </div>
      </div>
    </section>
  )
}
