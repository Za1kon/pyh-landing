import type { Metadata } from 'next'
import './globals.scss'

export const metadata: Metadata = {
  title: 'P&H · Técnico en Refrigeración | Provincia de Buenos Aires',
  description:
    'Walter Castro, técnico independiente en refrigeración en la provincia de Buenos Aires. Reparación e instalación de aires acondicionados y heladeras familiares y comerciales. WhatsApp: 11-3280-4103.',
  keywords: [
    'técnico refrigeración Buenos Aires',
    'reparación aire acondicionado Buenos Aires',
    'reparación heladeras Buenos Aires',
    'servicio técnico aires acondicionados provincia Buenos Aires',
    'técnico heladeras comerciales Buenos Aires',
    'instalación aire acondicionado Buenos Aires',
    'carga de gas heladera Buenos Aires',
    'técnico refrigeración GBA',
    'Walter Castro refrigeración',
    'P&H refrigeración',
  ],
  icons: {
    icon: '/favicon.svg',
  },
  openGraph: {
    title: 'P&H · Técnico en Refrigeración | Provincia de Buenos Aires',
    description:
      'Técnico independiente en refrigeración. Reparación e instalación de aires y heladeras en la provincia de Buenos Aires.',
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