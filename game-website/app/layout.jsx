import './globals.css'

export const metadata = {
  title: 'GameForge - Your Android Game Hub',
  description: 'Download, rate, and share amazing Android games',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
