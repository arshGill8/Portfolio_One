import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.line}>
          <span className={styles.star} aria-hidden="true">✦</span>
          built by <span className={styles.name}>arshpreet gill</span>
          <span className={styles.star} aria-hidden="true">✦</span>
        </p>
        <p className={styles.tag}>
          always learning, always shipping
        </p>
      </div>
    </footer>
  )
}
