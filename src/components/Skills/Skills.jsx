import './Skills.css'
import { useEffect, useRef } from 'react'
import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaGitAlt,
  FaDocker
} from 'react-icons/fa'

import {
  SiDotnet,
  SiSwagger,
  SiPostman
} from 'react-icons/si'
import { FaDatabase } from 'react-icons/fa'

export default function Skills() {
  const gridRef = useRef(null)

  useEffect(() => {
    const grid = gridRef.current
    if (!grid) return

    let interval = null
    // autoplay only for small screens where carousel is used
    const shouldAutoplay = () => window.matchMedia('(max-width: 900px)').matches

    const start = () => {
      if (!shouldAutoplay()) return
      // advance one card width every 3s
      interval = setInterval(() => {
        if (!grid) return
        const firstCard = grid.querySelector('.skill-card')
        const cardWidth = firstCard ? firstCard.offsetWidth + 20 : grid.clientWidth
        const maxScroll = grid.scrollWidth - grid.clientWidth
        let next = grid.scrollLeft + cardWidth
        if (next > maxScroll) next = 0
        grid.scrollTo({ left: next, behavior: 'smooth' })
      }, 3000)
    }

    const stop = () => {
      if (interval) { clearInterval(interval); interval = null }
    }

    start()

    // pause on interaction
    grid.addEventListener('mouseenter', stop)
    grid.addEventListener('mouseleave', start)
    grid.addEventListener('touchstart', stop)
    grid.addEventListener('touchend', start)

    // restart if resized
    const onResize = () => {
      stop()
      start()
    }
    window.addEventListener('resize', onResize)

    return () => {
      stop()
      grid.removeEventListener('mouseenter', stop)
      grid.removeEventListener('mouseleave', start)
      grid.removeEventListener('touchstart', stop)
      grid.removeEventListener('touchend', start)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <section className="skills" id="tecnologias">
      <h2 className="section-title">Tecnologías & Skills</h2>
      <p className="section-sub">
        Tecnologías que uso para crear soluciones reales y escalables
      </p>

      <div className="skills-grid" ref={gridRef}>

        {/* FRONTEND */}
        <div className="skill-card frontend">
          <h3>Frontend</h3>
          <div className="skill-list">
            <span><FaReact /> React</span>
            <span><FaHtml5 /> HTML5</span>
            <span><FaCss3Alt /> CSS3</span>
            <span><FaJs /> JavaScript</span>
          </div>
        </div>

        {/* BACKEND */}
        <div className="skill-card backend">
          <h3>Backend</h3>
          <div className="skill-list">
            <span><SiDotnet /> .NET</span>
            <span><FaDatabase /> SQL Server</span>
            <span><SiSwagger /> Swagger</span>
          </div>
        </div>

        {/* TOOLS */}
        <div className="skill-card tools">
          <h3>Herramientas</h3>
          <div className="skill-list">
            <span><FaGitAlt /> Git</span>
            <span><FaDocker /> Docker</span>
            <span><SiPostman /> Postman</span>
          </div>
        </div>

      </div>
    </section>
  )
}
