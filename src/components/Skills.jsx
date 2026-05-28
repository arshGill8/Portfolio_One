import { skills } from '../data/skills'
import styles from './Skills.module.css'

const accents = ['lime', 'pink', 'yellow', 'blue', 'purple', 'orange']

export default function Skills() {
  return (
    <section id="skills" className={styles.skills}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.kicker}>02 / stack</span>
          <h2 className={styles.title}>
            my <span className={styles.titleAccent}>tech</span> stack
          </h2>
        </div>
        <div className={styles.grid}>
          {skills.map((skill, i) => (
            <SkillCard
              key={skill.name}
              {...skill}
              accent={accents[i % accents.length]}
              index={i}
            />
          ))}
        </div>
        <p className={styles.note}>
          <span aria-hidden="true">✦</span> dashed cards = skills i'm actively learning
        </p>
      </div>
    </section>
  )
}

function SkillCard({ icon, name, desc, level, status, accent, index }) {
  const isLearning = status === 'learning' || status === 'up next'

  return (
    <div
      className={`${styles.card} ${styles[`accent_${accent}`]} ${
        isLearning ? styles.learning : ''
      }`}
      data-i={index}
    >
      <div className={styles.iconWrap}>
        <span className={styles.icon}>{icon}</span>
      </div>
      <div className={styles.name}>{name}</div>
      <div className={styles.desc}>{desc}</div>
      <div className={styles.barRow}>
        <div className={styles.barTrack}>
          <div className={styles.bar} style={{ width: `${level}%` }} />
        </div>
        <span className={styles.barNum}>{level}%</span>
      </div>
      <span className={styles.tag}>{status}</span>
    </div>
  )
}
