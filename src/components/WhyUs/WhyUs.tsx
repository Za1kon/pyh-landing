import styles from './WhyUs.module.scss'

const reasons = [
  {
    num: '01',
    title: 'Te atiendo yo directamente',
    desc: 'No mando a nadie en mi lugar. Soy yo quien va, revisa y repara.',
  },
  {
    num: '02',
    title: 'Te cuento qué tiene antes de arrancar',
    desc: 'Siempre te explico el diagnóstico y el precio antes de hacer cualquier cosa.',
  },
  {
    num: '03',
    title: 'Trato de responder rápido',
    desc: 'Entiendo que un equipo roto suele ser urgente. Hago lo posible para coordinar pronto.',
  },
  {
    num: '04',
    title: 'Trabajo con honestidad',
    desc: 'Si un equipo no tiene reparación o no vale ya la pena hacerlo, te lo digo. No cobro por trabajo deshonesto.',
  },
]

export default function WhyUs() {
  return (
    <section className={styles.section} id="nosotros">
      <div className={styles.inner}>
        <div className={styles.text}>
          <p className={styles.label}>Cómo trabajo</p>
          <h2>
            Directo y sin<br />
            <span className={styles.accent}>vueltas.</span>
          </h2>
          <p className={styles.desc}>
            Soy técnico independiente. Trabajo en la provincia de Buenos Aires
            atendiendo hogares, comercios y depósitos.
          </p>
          <a
            href="https://wa.me/5491132804103?text=Hola%20Walter%2C%20vengo%20de%20tu%20p%C3%A1gina%20web"
            target="_blank"
            rel="noreferrer"
            className={styles.cta}
          >
            Escribime por WhatsApp →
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