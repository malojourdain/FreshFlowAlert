import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'FreshFlowAlert — Smart Price Drop Alerts',
  description: 'Get notified when fresh food prices drop near you. Save money, reduce waste.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  )
}
