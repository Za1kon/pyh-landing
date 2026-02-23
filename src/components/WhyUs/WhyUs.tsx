import styles from './WhyUs.module.scss'

const reasons = [
  {
    num: '01',
    title: 'Técnico con experiencia real',
    desc: 'No mandamos a cualquiera. Walter atiende personalmente cada trabajo con años de oficio en refrigeración.',
  },
  {
    num: '02',
    title: 'Diagnóstico honesto',
    desc: 'Te decimos exactamente qué tiene el equipo y cuánto va a costar antes de tocar nada.',
  },
  {
    num: '03',
    title: 'Respuesta el mismo día',
    desc: 'Coordinamos turno rápido porque sabemos que un equipo roto en verano no puede esperar.',
  },
  {
    num: '04',
    title: 'Garantía en repuestos y mano de obra',
    desc: 'Usamos piezas de calidad y dejamos todo asentado. Si algo falla, volvemos.',
  },
]

export default function WhyUs() {
  return (
    <section className={styles.section} id="nosotros">
      <div className={styles.inner}>
        <div className={styles.text}>
          <p className={styles.label}>Por qué elegirnos</p>
          <h2>
            Trabajo serio,<br />
            <span className={styles.accent}>precio justo.</span>
          </h2>
          <p className={styles.desc}>
            Somos un servicio técnico familiar con trayectoria en la zona.
            Atendemos hogares, comercios y empresas con el mismo compromiso de siempre.
          </p>
          <a
            href="https://wa.me/5491132804103"
            target="_blank"
            rel="noreferrer"
            className={styles.cta}
          >
            Hablá con Walter →
          </a>
        </div>

        <div className={styles.list}>
          {reasons.map((r) => (
            <div key={r.num} className={styles.item}>
              <span className={styles.num}>{r.num}</span>
              <div>
                <h3>{r.title}</h3>
                <p>{r.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}