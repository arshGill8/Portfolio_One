import styles from './About.module.css'

const stats = [
  { num: 'React', label: 'primary stack', color: 'lime' },
  { num: '∞', label: 'things to learn', color: 'pink' },
  { num: '100%', label: 'passion level', color: 'yellow' },
  { num: 'NOW', label: 'available', color: 'blue' },
]

export default function About() {
  return (
    <section id="about" className={styles.about}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.kicker}>01 / about</span>
          <h2 className={styles.title}>
            who <span className={styles.titleAccent}>am i?</span>
          </h2>
        </div>
        <div className={styles.grid}>
          <div className={styles.text}>
            <p>
              Hey! I'm Arshpreet — a web developer who's into building{' '}
              <em className={styles.em}>clean, fast, and unmistakably mine</em>{' '}
              digital experiences. I started with React.js and I'm constantly
              expanding the toolkit.
            </p>
            <p>
              I love the problem-solving side of dev — turning ideas into
              reality, one commit at a time. When I'm not coding, I'm learning
              the next thing that'll level up my stack.
            </p>
            <p className={styles.callout}>
              <span aria-hidden="true">✦</span> open to collaborations,
              freelance, and exciting new opportunities.
            </p>
          </div>
          <div className={styles.stats}>
            {stats.map(({ num, label, color }, i) => (
              <div
                key={label}
                className={`${styles.statCard} ${styles[`c_${color}`]}`}
                data-i={i}
              >
                <span className={styles.statNum}>{num}</span>
                <span className={styles.statLabel}>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
