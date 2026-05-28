import { useState } from 'react'
import styles from './Contact.module.css'

// TODO: wire up to EmailJS or Formspree for real email sending
export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', form)
    setSent(true)
    setForm({ name: '', email: '', message: '' })
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <section id="contact" className={styles.contact}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.kicker}>04 / holla</span>
          <h2 className={styles.title}>
            let's <span className={styles.titleAccent}>talk!</span>
          </h2>
        </div>

        <div className={styles.inner}>
          <div className={styles.intro}>
            <p className={styles.note}>
              got a project, a wild idea, or just want to say hi? slide into
              the form — i read every message.
            </p>
            <div className={styles.links}>
              <a
                href="https://github.com/arshpreetgill"
                target="_blank"
                rel="noreferrer"
                className={`${styles.contactLink} ${styles.linkLime}`}
              >
                <span className={styles.linkLabel}>github</span>
                <span aria-hidden="true">↗</span>
              </a>
              <a
                href="https://linkedin.com/in/arshpreetgill"
                target="_blank"
                rel="noreferrer"
                className={`${styles.contactLink} ${styles.linkBlue}`}
              >
                <span className={styles.linkLabel}>linkedin</span>
                <span aria-hidden="true">↗</span>
              </a>
              <a
                href="mailto:arshpreet@email.com"
                className={`${styles.contactLink} ${styles.linkPink}`}
              >
                <span className={styles.linkLabel}>email</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.group}>
              <label htmlFor="name">name</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="your name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className={styles.group}>
              <label htmlFor="email">email</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="your@email.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className={styles.group}>
              <label htmlFor="message">message</label>
              <textarea
                id="message"
                name="message"
                placeholder="what's on your mind?"
                value={form.message}
                onChange={handleChange}
                required
              />
            </div>
            <button
              type="submit"
              className={`${styles.btn} ${sent ? styles.btnSent : ''}`}
            >
              {sent ? 'sent ✓' : 'send it →'}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
