import { useState, useEffect } from "react";
import styles from "./Navbar.module.css";

const links = ["about", "skills", "projects", "contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ""}`}>
      <a href="#hero" className={styles.logo}>
        <span className={styles.logoMark}>AG</span>
        <span className={styles.logoStar}>✦</span>
      </a>
      <ul className={styles.links}>
        {links.map((link, i) => (
          <li key={link}>
            <a href={`#${link}`} className={styles.link} data-i={i}>
              {link}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
