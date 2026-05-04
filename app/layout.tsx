import type { Metadata } from 'next'

import './globals.css'

export const metadata: Metadata = {
  title: 'Prisma Mirror',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html dir='rtl'>
      <body></body>
    </html>
  )
}
