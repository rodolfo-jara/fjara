import './Skills.css'
import { FaJava } from 'react-icons/fa'
import { DiMsqlServer } from 'react-icons/di'
import {
  SiReact, SiNextdotjs, SiTypescript, SiJavascript, SiHtml5, SiCss3, SiAngular,
  SiSpringboot, SiSpring, SiDotnet,
  SiFlutter, SiDart, SiAndroid,
  SiPostgresql, SiMysql,
  SiGit, SiGithub, SiDocker, SiPostman, SiSwagger, SiApachemaven, SiGithubactions, SiJunit5,
} from 'react-icons/si'
import { TbBrowser, TbServer2, TbDeviceMobile, TbDatabase, TbTool, TbApi, TbBox } from 'react-icons/tb'

/*
  Cada tecnología: nombre, ícono y color de marca (se usa en el ícono y en el brillo al pasar el mouse).
  Para agregar una, copia una línea dentro de la categoría correspondiente.
*/
const CATEGORIES = [
  {
    id: 'backend',
    title: 'Backend',
    icon: TbServer2,
    accent: '#22c55e',
    skills: [
      { name: 'Java', icon: FaJava, color: '#ED8B00' },
      { name: 'Spring Boot', icon: SiSpringboot, color: '#6DB33F' },
      { name: 'Spring Data JPA', icon: SiSpring, color: '#6DB33F' },
      { name: 'Spring Cloud', icon: SiSpring, color: '#6DB33F' },
      { name: '.NET', icon: SiDotnet, color: '#8B6CF6' },
      { name: 'APIs REST', icon: TbApi, color: '#94A3B8' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    icon: TbBrowser,
    accent: '#3b82f6',
    skills: [
      { name: 'React', icon: SiReact, color: '#61DAFB' },
      { name: 'Next.js', icon: SiNextdotjs, color: '#FFFFFF' },
      { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
      { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
      { name: 'HTML5', icon: SiHtml5, color: '#E34F26' },
      { name: 'CSS3', icon: SiCss3, color: '#2D8CE6' },
      { name: 'Angular', icon: SiAngular, color: '#DD0031' },
    ],
  },
  {
    id: 'mobile',
    title: 'Desarrollo móvil',
    icon: TbDeviceMobile,
    accent: '#06b6d4',
    skills: [
      { name: 'Flutter', icon: SiFlutter, color: '#54C5F8' },
      { name: 'Dart', icon: SiDart, color: '#2FA8E0' },
      { name: 'Android', icon: SiAndroid, color: '#3DDC84' },
    ],
  },
  {
    id: 'databases',
    title: 'Bases de datos',
    icon: TbDatabase,
    accent: '#f59e0b',
    skills: [
      { name: 'PostgreSQL', icon: SiPostgresql, color: '#5B8DEF' },
      { name: 'SQL Server', icon: DiMsqlServer, color: '#E3393B' },
      { name: 'MySQL', icon: SiMysql, color: '#5B9BD5' },
    ],
  },
  {
    id: 'tools',
    title: 'Herramientas y DevOps',
    icon: TbTool,
    accent: '#a855f7',
    skills: [
      { name: 'Git', icon: SiGit, color: '#F05032' },
      { name: 'GitHub', icon: SiGithub, color: '#FFFFFF' },
      { name: 'Docker', icon: SiDocker, color: '#2496ED' },
      { name: 'Postman', icon: SiPostman, color: '#FF6C37' },
      { name: 'Swagger/OpenAPI', icon: SiSwagger, color: '#85EA2D' },
      { name: 'Maven', icon: SiApachemaven, color: '#E0475D' },
      { name: 'GitHub Actions', icon: SiGithubactions, color: '#2088FF' },
      { name: 'JUnit', icon: SiJunit5, color: '#25A162' },
      { name: 'Testcontainers', icon: TbBox, color: '#94A3B8' },
    ],
  },
]

export default function Skills() {
  return (
    <section className="skills" id="tecnologias" aria-labelledby="skills-title">
      <h2 className="section-title" id="skills-title">Tecnologías &amp; Skills</h2>
      <p className="section-sub">
        Tecnologías que uso para crear soluciones reales y escalables
      </p>

      <div className="skills-grid">
        {CATEGORIES.map(({ id, title, icon: CategoryIcon, accent, skills }) => (
          <article
            key={id}
            className={`skill-card skill-card--${id}`}
            style={{ '--accent': accent }}
            aria-labelledby={`skills-${id}`}
          >
            <header className="skill-card-header">
              <span className="skill-card-icon" aria-hidden="true"><CategoryIcon /></span>
              <h3 id={`skills-${id}`}>{title}</h3>
              <span className="skill-count">{skills.length}</span>
            </header>

            <ul className="skill-list">
              {skills.map(({ name, icon: Icon, color }) => (
                <li key={name} className="skill-chip" style={{ '--brand': color }}>
                  <Icon className="skill-chip-icon" aria-hidden="true" />
                  <span>{name}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
