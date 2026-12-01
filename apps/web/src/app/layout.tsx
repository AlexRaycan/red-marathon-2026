import { PROJECT_NAME } from '@app/constants'
import type { Metadata } from 'next'

import './globals.css'

export const metadata: Metadata = {
  title: `${PROJECT_NAME} – Watch. Read. Play. Connect.`,
  description:
    'Your social network for movies, series, anime, books, and games.'
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang='en'
      className='h-full antialiased'
    >
      <body className='min-h-full flex flex-col'>{children}</body>
    </html>
  )
}
