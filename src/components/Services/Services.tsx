import styles from './Services.module.scss'

const services = [
  {
    icon: '❄️',
    title: 'Aires acondicionados',
    desc: 'Instalación, limpieza y reparación de equipos split y multi-split de todas las marcas.',
  },
  {
    icon: '🧊',
    title: 'Heladeras familiares',
    desc: 'Diagnóstico y reparación de heladeras de una y dos puertas, no frost y convencionales.',
  },
  {
    icon: '🏭',
    title: 'Equipos comerciales',
    desc: 'Cámaras frigoríficas, exhibidoras, freezers y equipos de uso intensivo.',
  },
  {
    icon: '💨',
    title: 'Carga de gas',
    desc: 'Recarga con gas certificado para heladeras y aires acondicionados.',
  },
  {
    icon: '🔧',
    title: 'Mantenimiento',
    desc: 'Revisiones periódicas para mantener el equipo en buen estado y evitar roturas.',
  },
  {
    icon: '🛠️',
    title: 'Diagnóstico',
    desc: 'Si no sabés qué tiene tu equipo, paso a revisarlo y te cuento qué encontré.',
  },
]

export default function Services() {
  return (
    <section className={styles.services} id="servicios">
      <div className={styles.header}>
        <p className={styles.label}>En qué puedo ayudarte</p>
        <h2 className={styles.title}>Servicios</h2>
        <p className={styles.desc}>
          Trabajo con todo tipo de equipos de frío, tanto para el hogar como para el comercio.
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