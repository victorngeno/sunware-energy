import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Off-Grid Solar for a Resort Property in Kiserian, Kajiado | Carport, Solar & Wiring | Sunware Energy',
  description: 'Sunware Energy delivered a complete solar solution for a retreat in Loipoksen, Kiserian: a custom steel solar carport, a 6.2kWp solar system with a 5kW hybrid inverter and 5kWh lithium battery, and full electrical wiring for every room.',
  alternates: { canonical: 'https://sunwareenergy.com/portfolio/kiserian-resort' },
  openGraph: {
    title: 'Off-Grid Solar for a Resort Property in Kiserian, Kajiado | Carport, Solar & Wiring | Sunware Energy',
    description: 'Sunware Energy delivered a complete solar solution for a retreat in Loipoksen, Kiserian: a custom steel solar carport, a 6.2kWp solar system with a 5kW hybrid inverter and 5kWh lithium battery, and full electrical wiring for every room.',
    url: 'https://sunwareenergy.com/portfolio/kiserian-resort',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Off-Grid Solar for a Resort Property in Kiserian, Kajiado | Carport, Solar & Wiring | Sunware Energy',
    description: 'Sunware Energy delivered a complete solar solution for a retreat in Loipoksen, Kiserian: a custom steel solar carport, a 6.2kWp solar system with a 5kW hybrid inverter and 5kWh lithium battery, and full electrical wiring for every room.',
  },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
