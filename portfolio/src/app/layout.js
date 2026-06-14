import { Press_Start_2P } from 'next/font/google'
import { Silkscreen } from 'next/font/google'
import './globals.css'

const pressStart = Press_Start_2P({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-heading',
})

const silkscreen = Silkscreen({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-body',
})

export const metadata = {
  title: 'alan roar | Mecatronics Portfolio',
  description: 'Engineering portfolio',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${pressStart.variable} ${silkscreen.variable}`} suppressHydrationWarning>
      <body suppressHydrationWarning>
        {children}
      </body>
    </html>
  )
}