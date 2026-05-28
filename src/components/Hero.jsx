import { useState, useEffect } from 'react'
import styles from './Hero.module.css'

const ROLES = [
  'frontend developer',
  'react.js enthusiast',
  'full stack learner',
  'ui builder',
]

function useTypingEffect(words) {
  const [display, setDisplay] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = words[wordIndex]
    const timeout = setTimeout(() => {
      if (!deleting) {
        setDisplay(word.slice(0, charIndex + 1))
        setCharIndex((c) => c + 1)
        if (charIndex + 1 === word.length) {
          setTimeout(() => setDeleting(true), 1800)
        }
      } else {
        setDisplay(word.slice(0, charIndex - 1))
        setCharIndex((c) => c - 1)
        if (charIndex - 1 === 0) {
          setDeleting(false)
          setWordIndex((i) => (i + 1) % words.length)
        }
      }
    }, deleting ? 60 : 100)

    return () => clearTimeout(timeout)
  }, [charIndex, deleting, wordIndex, words])

  return display
}

export default function Hero() {
  const typed = useTypingEffect(ROLES)

  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.blobA} aria-hidden="true" />
      <div className={styles.blobB} aria-hidden="true" />

      <div className={styles.container}>
        <div className={styles.tag}>
          <span className={styles.dot} aria-hidden="true" />
          available for work
          <span className={styles.tagStar} aria-hidden="true">✦</span>
        </div>

        <h1 className={styles.name}>
          <span className={styles.line}>
            HEY!<span className={styles.smallStar} aria-hidden="true">✦</span>
          </span>
          <span className={styles.line}>
            I'M <span className={styles.highlight}>ARSH</span>
          </span>
          <span className={`${styles.line} ${styles.lineOutline}`}>
            GILL<span className={styles.period}>.</span>
          </span>
        </h1>

        <p className={styles.role}>
          <span className={styles.bracket}>{'>'}</span>
          <span className={styles.typed}>{typed}</span>
          <span className={styles.cursor} aria-hidden="true">▌</span>
        </p>

        <div className={styles.cta}>
          <a href="#projects" className={`${styles.btn} ${styles.btnLime}`}>
            view work <span aria-hidden="true">→</span>
          </a>
          <a href="#contact" className={`${styles.btn} ${styles.btnGhost}`}>
            say hi
          </a>
        </div>

        <div className={styles.scrollCue} aria-hidden="true">
          ↓ scroll for chaos ↓
        </div>
      </div>
    </section>
  )
}
