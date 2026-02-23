import styles from './Services.module.scss'

const services = [
  {
    icon: '❄️',
    title: 'Aires Acondicionados',
    desc: 'Instalación, limpieza técnica y reparación de equipos split, multi-split y ventana de todas las marcas.',
  },
  {
    icon: '🧊',
    title: 'Heladeras Familiares',
    desc: 'Diagnóstico preciso y reparación de heladeras de una y dos puertas, no frost y convencionales.',
  },
  {
    icon: '🏭',
    title: 'Equipos Comerciales',
    desc: 'Cámaras frigoríficas, exhibidoras verticales, freezers y equipos de uso intensivo para comercios.',
  },
  {
    icon: '💨',
    title: 'Carga de Gas',
    desc: 'Recarga con gas certificado (R22, R410A, R134A) para heladeras y aires acondicionados.',
  },
  {
    icon: '🔧',
    title: 'Mantenimiento Preventivo',
    desc: 'Revisiones programadas para evitar roturas costosas, mejorar el rendimiento y reducir el consumo.',
  },
  {
    icon: '⚡',
    title: 'Atención Urgente',
    desc: 'Coordinamos visita el mismo día o al siguiente. El frío no espera y nosotros tampoco.',
  },
]

export default function Services() {
  return (
    <section className={styles.services} id="servicios">
      <div className={styles.header}>
        <p className={styles.label}>Lo que hacemos</p>
        <h2 className={styles.title}>Servicios</h2>
        <p className={styles.desc}>
          Todo lo que necesitás para mantener tus equipos de frío funcionando al máximo.
        </p>
      </div>

      <div className={styles.grid}>
        {services.map((s, i) => (
          <div
            key={s.title}
            className={styles.card}
            style={{ animationDelay: `${i * 0.08}s` }}
          >
            <span className={styles.icon}>{s.icon}</span>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
            <div className={styles.accent} />
          </div>
        ))}
      </div>
    </section>
  )
}