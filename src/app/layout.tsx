import type { Metadata } from 'next'
import './globals.scss'

export const metadata: Metadata = {
  title: 'P&H Refrigeración · Servicio Técnico',
  description:
    'Servicio técnico profesional en refrigeración. Instalación, reparación y mantenimiento de aires acondicionados y heladeras familiares y comerciales. Zona GBA. WhatsApp: 11-3280-4103.',
  keywords: ['refrigeración', 'aire acondicionado', 'heladeras', 'servicio técnico', 'GBA', 'reparación'],
  openGraph: {
    title: 'P&H Refrigeración · Servicio Técnico',
    description: 'Instalación, reparación y mantenimiento de aires y heladeras en GBA.',
    locale: 'es_AR',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}