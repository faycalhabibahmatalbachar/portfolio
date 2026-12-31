import { Inter, Space_Grotesk } from 'next/font/google'
import { content, profile } from './data/content'
import './css/globals.css'
import './css/portfolio.css'

// Polices hébergées avec le site : téléchargées à la construction, aucun appel à Google chez le visiteur.
const body = Inter({ subsets: ['latin'], variable: '--font-body' })
const display = Space_Grotesk({ subsets: ['latin'], variable: '--font-display' })

export const metadata = {
  metadataBase: new URL(profile.url),
  title: content.en.title,
  description: content.en.description,
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable}`}>
      <body>{children}</body>
    </html>
  )
}
