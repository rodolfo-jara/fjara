import './Projects.css'
import { useEffect, useRef, useState } from 'react'
import { FaGithub, FaArrowRight, FaMobileAlt, FaGlobe, FaTimes, FaCheck, FaVolumeMute, FaVolumeUp, FaExternalLinkAlt } from 'react-icons/fa'
import bookstoreImg from '../../assets/bookstore_app_preview.png'
import ratingImg from '../../assets/rating_app_preview.png'
import horebImg from '../../assets/horebtech_preview.jpg'
import contarusVideo from '../../assets/contarus_promo.mp4'
import contarusPoster from '../../assets/contarus_poster.jpg'

/*
  Lista de proyectos. Para agregar o editar uno, cambia estos objetos:
  - image:    importa la captura arriba (como bookstoreImg) o usa null para el espacio provisional.
  - video:    opcional; importa un .mp4 arriba. Se reproduce en silencio y en bucle (usa image como portada).
  - demo/code: URL o null (si es null, el botón no aparece). demoLabel cambia el texto del botón.
  - status:   'Terminado', 'En desarrollo' u otro texto, o null para no mostrarlo.
  - category: tipo de proyecto; también elige el ícono del espacio provisional ("App móvil" → teléfono).
  - features: lista para la vista de detalles (vacía = sin botón "Ver detalles").
*/
const PROJECTS = [
  {
    title: 'ContaRUS',
    subtitle: 'Aplicación de control tributario para pequeños negocios',
    category: 'App móvil',
    status: 'Terminado',
    description:
      'Aplicación móvil Android para registrar y dar seguimiento a las compras y ventas de pequeños contribuyentes acogidos al Nuevo RUS en Perú.',
    longDescription:
      'Aplicación móvil Android desarrollada con Flutter y Dart, orientada a facilitar el registro y seguimiento de compras y ventas de pequeños contribuyentes acogidos al Nuevo RUS en Perú.',
    features: [
      'Registro y edición de compras y ventas.',
      'Seguimiento de los ingresos y egresos mensuales.',
      'Control del límite mensual de S/ 8,000 del Nuevo RUS.',
      'Alertas preventivas mediante indicadores visuales.',
      'Autenticación de usuarios y persistencia de sesión.',
      'Consulta de información almacenada sin conexión.',
    ],
    tech: ['Flutter', 'Dart', 'Android'],
    image: contarusPoster,
    video: contarusVideo,
    demo: null,
    code: null,
  },
  {
    title: 'HOREB TECH',
    subtitle: 'Sitio web corporativo',
    category: 'Sitio web',
    status: 'Terminado',
    description:
      'Desarrollo y rediseño de la plataforma web de una empresa tecnológica, enfocada en presentar sus servicios digitales y facilitar el contacto con potenciales clientes.',
    longDescription:
      'Desarrollo y rediseño de una plataforma web corporativa para una empresa tecnológica, enfocada en presentar servicios digitales, mejorar la experiencia del usuario y facilitar el contacto con potenciales clientes.',
    features: [
      'Diseño moderno, adaptable a dispositivos móviles.',
      'Componentes interactivos y animaciones.',
      'Presentación de servicios tecnológicos.',
      'Formularios de contacto y cotización.',
      'Integración de canales de comunicación como WhatsApp y correo electrónico.',
      'Mejoras de interfaz y experiencia de usuario (UI/UX).',
    ],
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    image: horebImg,
    imageType: 'screenshot',
    demo: 'https://horebtech.pe',
    demoLabel: 'Visitar sitio',
    code: null,
  },
  {
    title: 'Librería Online',
    category: 'Proyecto',
    status: null,
    description:
      'Tienda de libros con catálogo por categorías, buscador, carrito de compras, reseñas de clientes y un asistente para encontrar libros.',
    features: [],
    tech: ['React', '.NET', 'SQL Server'], // TODO: confirmar tecnologías
    image: bookstoreImg,
    demo: null,
    code: 'https://github.com/rodolfo-jara/bookshop',
  },
  {
    title: 'ServiceRate',
    category: 'Proyecto',
    status: null,
    description:
      'Sistema de calificaciones donde los usuarios evalúan servicios con estrellas, dejan comentarios y ven el promedio de reseñas de cada uno.',
    features: [],
    tech: ['React', '.NET', 'SQL Server'], // TODO: confirmar tecnologías
    image: ratingImg,
    demo: null,
    code: 'https://github.com/rodolfo-jara/ProyectoSistemaDeCalificaciones',
  },
  {
    title: 'Plataforma de Clases Online',
    category: 'Proyecto',
    status: null,
    description:
      'Sistema web con autenticación, roles, consumo de APIs y dashboard moderno.',
    features: [],
    tech: ['React', '.NET', 'SQL Server'],
    image: 'https://assets.justinmind.com/wp-content/uploads/2021/11/web-design-portfolio-templates-eve.png', // TODO: reemplazar con captura real
    demo: null,
    code: null,
  },
]

function StatusBadge({ status }) {
  if (!status) return null
  return (
    <span className={`project-status ${status === 'En desarrollo' ? '' : 'is-done'}`}>
      <span className="project-status-dot" aria-hidden="true" />
      {status}
    </span>
  )
}

function ProjectVideo({ project, isActive }) {
  const videoRef = useRef(null)
  const [soundOn, setSoundOn] = useState(false)
  // Fuera de pantalla siempre va en silencio
  const [inView, setInView] = useState(false)

  // Detecta si el video está en pantalla (en celular los proyectos van apilados)
  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.4 })
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  // Escritorio: solo el proyecto activo. Celular: el que esté en pantalla.
  const stacked = typeof window !== 'undefined' && window.matchMedia('(max-width: 900px)').matches
  const playing = stacked ? inView : isActive
  const muted = !(soundOn && playing)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (playing && !reduceMotion) {
      video.play().catch(() => {})
    } else {
      video.pause()
    }
  }, [playing])

  return (
    <div className="project-media">
      <video
        ref={videoRef}
        src={project.video}
        poster={project.image}
        muted={muted}
        loop
        playsInline
        preload="metadata"
        aria-label={`Video de presentación de ${project.title}`}
      />
      <button
        type="button"
        className="media-sound"
        onClick={() => {
          const video = videoRef.current
          setSoundOn(muted)
          video?.play().catch(() => {})
        }}
        aria-label={muted ? 'Activar sonido del video' : 'Silenciar video'}
        tabIndex={stacked || isActive ? 0 : -1}
      >
        {muted ? <FaVolumeMute /> : <FaVolumeUp />}
      </button>
    </div>
  )
}

function ProjectVisual({ project, isActive }) {
  if (project.video) {
    return <ProjectVideo project={project} isActive={isActive} />
  }
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={`Vista previa de ${project.title}`}
        loading="lazy"
        className={project.imageType === 'screenshot' ? 'is-screenshot' : ''}
      />
    )
  }
  const isMobile = project.category === 'App móvil'
  const Icon = isMobile ? FaMobileAlt : FaGlobe
  return (
    <div className={`project-placeholder ${isMobile ? 'is-mobile' : ''}`} role="img" aria-label={`Captura de ${project.title} próximamente`}>
      <div className="placeholder-frame">
        <Icon className="placeholder-icon" aria-hidden="true" />
        <span className="placeholder-title">{project.title}</span>
        <span className="placeholder-note">Captura próximamente</span>
      </div>
    </div>
  )
}

function ProjectDetails({ project, onClose }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    dialog.showModal()
    const root = document.documentElement
    const prev = root.style.overflow
    root.style.overflow = 'hidden'
    return () => {
      root.style.overflow = prev
    }
  }, [])

  return (
    <dialog
      ref={dialogRef}
      className="project-dialog"
      aria-labelledby="project-dialog-title"
      onClose={onClose}
      onClick={(e) => { if (e.target === dialogRef.current) dialogRef.current.close() }}
    >
      <div className="dialog-body">
        <button type="button" className="dialog-close" onClick={() => dialogRef.current.close()} aria-label="Cerrar detalles">
          <FaTimes />
        </button>

        <div className="dialog-meta">
          <span className="dialog-category">{project.category}</span>
          <StatusBadge status={project.status} />
        </div>

        <h3 id="project-dialog-title">{project.title}</h3>
        {project.subtitle && <p className="dialog-subtitle">{project.subtitle}</p>}

        <p className="dialog-desc">{project.longDescription ?? project.description}</p>

        <h4>Funcionalidades</h4>
        <ul className="dialog-features">
          {project.features.map((f) => (
            <li key={f}><FaCheck aria-hidden="true" /> {f}</li>
          ))}
        </ul>

        <h4>Tecnologías</h4>
        <div className="project-tech">
          {project.tech.map((t) => <span key={t}>{t}</span>)}
        </div>

        {project.demo && (
          <a className="dialog-link" href={project.demo} target="_blank" rel="noopener noreferrer">
            {project.demoLabel ?? 'Ver demo'} <FaExternalLinkAlt />
          </a>
        )}
      </div>
    </dialog>
  )
}

export default function Projects() {
  const scrollerRef = useRef(null)
  const [active, setActive] = useState(0)
  const [openProject, setOpenProject] = useState(null)

  // Calcula qué proyecto mostrar según cuánto se ha avanzado dentro de la sección
  useEffect(() => {
    function onScroll() {
      const el = scrollerRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const scrollable = rect.height - window.innerHeight
      if (scrollable <= 0) return
      const progress = Math.min(Math.max(-rect.top / scrollable, 0), 0.9999)
      setActive(Math.floor(progress * PROJECTS.length))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  function goTo(index) {
    const el = scrollerRef.current
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY
    const step = (el.offsetHeight - window.innerHeight) / PROJECTS.length
    window.scrollTo({ top: top + step * index + step / 2, behavior: 'smooth' })
  }

  return (
    <section className="projects" id="proyectos">
      <header className="projects-header">
        <h2>Proyectos</h2>
        <p>
          Aplicaciones web y móviles donde aplico diseño moderno,
          buenas prácticas y tecnologías actuales.
        </p>
      </header>

      <div
        className="projects-scroller"
        ref={scrollerRef}
        style={{ '--count': PROJECTS.length }}
      >
        <div className="projects-sticky">
          <div className="projects-stage">
            {PROJECTS.map((project, i) => {
              const focusable = i === active ? 0 : -1
              return (
                <article
                  key={project.title}
                  className={`project-slide ${i === active ? 'is-active' : ''}`}
                  aria-hidden={i !== active}
                >
                  <div className="project-info">
                    <div className="project-kicker">
                      <span className="project-number">{String(i + 1).padStart(2, '0')}</span>
                      {project.category}
                      <StatusBadge status={project.status} />
                    </div>
                    <h3>{project.title}</h3>
                    {project.subtitle && <p className="project-subtitle">{project.subtitle}</p>}
                    <p className="project-desc">{project.description}</p>

                    <div className="project-tech">
                      {project.tech.map((t) => <span key={t}>{t}</span>)}
                    </div>

                    <div className="project-actions">
                      {project.features.length > 0 && (
                        <button type="button" className="btn-primary" onClick={() => setOpenProject(project)} tabIndex={focusable}>
                          Ver detalles <FaArrowRight />
                        </button>
                      )}
                      {project.demo && (
                        <a className="btn-ghost" href={project.demo} target="_blank" rel="noopener noreferrer" tabIndex={focusable}>
                          {project.demoLabel ?? 'Ver demo'} <FaExternalLinkAlt />
                        </a>
                      )}
                      {project.code && (
                        <a className="btn-ghost" href={project.code} target="_blank" rel="noopener noreferrer" tabIndex={focusable}>
                          <FaGithub /> Código
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="project-panel">
                    <ProjectVisual project={project} isActive={i === active} />
                  </div>
                </article>
              )
            })}
          </div>

          <nav className="project-dots" aria-label="Proyectos">
            {PROJECTS.map((project, i) => (
              <button
                key={project.title}
                type="button"
                className={i === active ? 'is-active' : ''}
                onClick={() => goTo(i)}
                aria-label={`Ir a ${project.title}`}
                aria-current={i === active}
              />
            ))}
          </nav>
        </div>
      </div>

      {openProject && (
        <ProjectDetails project={openProject} onClose={() => setOpenProject(null)} />
      )}
    </section>
  )
}
