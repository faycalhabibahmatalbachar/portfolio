import { content, profile } from './data/content'
import './css/globals.css'
import './css/portfolio.css'

export const metadata = {
  metadataBase: new URL(profile.url),
  title: content.en.title,
  description: content.en.description,
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
