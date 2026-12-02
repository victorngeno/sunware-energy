import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Industrial Solar Panel Cleaning in Athi River: 486 Panels, +20% Output | Sunware Energy',
  description: 'Sunware Energy cleaned 486 solar panels for an aluminium manufacturing plant in Athi River, removing cement stains with a motorised brush system and specialised detergent. The result was a 20% improvement in solar production.',
  alternates: { canonical: 'https://sunwareenergy.com/portfolio/athi-river-panel-cleaning' },
  openGraph: {
    title: 'Industrial Solar Panel Cleaning in Athi River: 486 Panels, +20% Output | Sunware Energy',
    description: 'Sunware Energy cleaned 486 solar panels for an aluminium manufacturing plant in Athi River, removing cement stains with a motorised brush system and specialised detergent. The result was a 20% improvement in solar production.',
    url: 'https://sunwareenergy.com/portfolio/athi-river-panel-cleaning',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Industrial Solar Panel Cleaning in Athi River: 486 Panels, +20% Output | Sunware Energy',
    description: 'Sunware Energy cleaned 486 solar panels for an aluminium manufacturing plant in Athi River, removing cement stains with a motorised brush system and specialised detergent. The result was a 20% improvement in solar production.',
  },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
