'use client'

import { useState, useEffect } from 'react'
import styles from './Navbar.module.scss'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <span className={styles.logo}>
        P<span>&amp;</span>H
      </span>
      <ul>
        <li><a href="#servicios">Servicios</a></li>
        <li><a href="#nosotros">Nosotros</a></li>
        <li>
          <a
            href="https://wa.me/5491132804103"
            target="_blank"
            rel="noreferrer"
            className={styles.cta}
          >
            Contactar
          </a>
        </li>
      </ul>
    </nav>
  )
}