import { cn } from '@app/utils'

import { Header } from '@/features/header'

import { fetchTrending } from './lib'
import { Features, Hero } from '@/pages/landing'

export default async function Home() {
  const items = await fetchTrending().catch(() => [])

  return (
    <main
      className={cn(
        'flex flex-col gap-6 overflow-hidden',
        'mx-auto h-dvh w-full',
        'px-10 pb-10'
      )}
    >
      <Header />
      <Hero items={items} />
      <Features />
    </main>
  )
}
