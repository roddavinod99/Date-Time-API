import './globals.css'

export const metadata = {
  title: 'DateTime API',
  description: 'Public Date and Time API by You'
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
