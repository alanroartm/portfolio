'use client'

import { use } from 'react'
import { NextIntlClientProvider } from 'next-intl'
import { ThemeProvider } from 'next-themes'
import Navbar from '../../../components/Navbar'

export default function LocaleLayout({ children, params }) {
  const { locale } = use(params)

  return (
    <NextIntlClientProvider locale={locale}>
      <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
        <div className="min-h-screen">
          <Navbar locale={locale} />
          {children}
        </div>
      </ThemeProvider>
    </NextIntlClientProvider>
  )
}