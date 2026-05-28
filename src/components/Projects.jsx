import { projects } from '../data/projects'
import styles from './Projects.module.css'

const accentCycle = ['lime', 'pink', 'yellow', 'blue']

export default function Projects() {
  return (
    <section id="projects" className={styles.projects}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.kicker}>03 / work</span>
          <h2 className={styles.title}>
            things i've <span className={styles.titleAccent}>built</span>
          </h2>
        </div>
        <div className={styles.grid}>
          {projects.map((project, i) => (
            <ProjectCard
              key={project.id}
              {...project}
              accent={accentCycle[i % accentCycle.length]}
              index={i}
            />
          ))}
          <div className={`${styles.card} ${styles.placeholder}`}>
            <span className={styles.plus} aria-hidden="true">+</span>
            <span className={styles.placeholderLabel}>future project</span>
          </div>
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ id, title, desc, stack, demo, repo, accent, index }) {
  return (
    <div className={`${styles.card} ${styles[`accent_${accent}`]}`} data-i={index}>
      <div className={styles.cardHeader}>
        <span className={styles.num}>p_{id}</span>
        <span className={styles.accentDot} aria-hidden="true" />
      </div>
      <h3 className={styles.cardTitle}>{title}</h3>
      <p className={styles.desc}>{desc}</p>
      <div className={styles.stack}>
        {stack.map((tag) => (
          <span key={tag} className={styles.stackTag}>{tag}</span>
        ))}
      </div>
      <div className={styles.links}>
        <a href={demo} className={styles.link}>
          live demo <span aria-hidden="true">↗</span>
        </a>
        <a href={repo} className={styles.link}>
          github <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  )
}
