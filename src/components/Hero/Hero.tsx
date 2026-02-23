import styles from './Hero.module.scss'

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.grid} aria-hidden="true" />
      <div className={styles.glow} aria-hidden="true" />

      <div className={styles.content}>
        <p className={styles.eyebrow}>— Walter Castro · Técnico en refrigeración</p>
        <h1 className={styles.heading}>
          Tu equipo<br />
          <span className={styles.h1Accent}>en buenas manos.</span>
        </h1>
        <p className={styles.sub}>
          Soy técnico en refrigeración con años de experiencia en la provincia de Buenos Aires.
          Reparo aires acondicionados y heladeras, tanto para hogares como para comercios.
        </p>
        <div className={styles.actions}>
          <a
            href="https://wa.me/5491132804103?text=Hola%20Walter%2C%20vengo%20de%20tu%20p%C3%A1gina%20web"
            target="_blank"
            rel="noreferrer"
            className={styles.btnPrimary}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.126 1.533 5.859L.057 23.716a.5.5 0 0 0 .638.606l5.98-1.453A11.952 11.952 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.807 9.807 0 0 1-5.031-1.384l-.36-.214-3.733.907.946-3.624-.235-.374A9.818 9.818 0 0 1 2.182 12C2.182 6.57 6.57 2.182 12 2.182S21.818 6.57 21.818 12 17.43 21.818 12 21.818z"/>
            </svg>
            Contactame por WhatsApp
          </a>
          <a href="#servicios" className={styles.btnSecondary}>
            Ver servicios ↓
          </a>
        </div>

        <div className={styles.stats}>
          <div className={styles.stat}>
            <strong>Prov. Buenos Aires</strong>
            <span>Zona de trabajo</span>
          </div>
          <div className={styles.divider} />
          <div className={styles.stat}>
            <strong>Efectivo &amp; Tarjetas</strong>
            <span>Medios de pago</span>
          </div>
          <div className={styles.divider} />
          <div className={styles.stat}>
            <strong>Familiar y comercial</strong>
            <span>Todo tipo de equipo</span>
          </div>
        </div>
      </div>

      <div className={styles.visual} aria-hidden="true">
        <div className={styles.circle1} />
        <div className={styles.circle2} />
        <div className={styles.iconGroup}>
          <span>❄️</span>
          <span>🧊</span>
          <span>💨</span>
        </div>
      </div>
    </section>
  )
}