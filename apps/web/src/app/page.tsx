import { cn } from '@app/utils'

import { Girl, Header } from '@/features/header'

import { fetchTrending } from '@/lib'

import { Features, Hero } from '@/pages/landing'

export default async function Home() {
  const items = await fetchTrending().catch(error => {
    console.error(error)

    return []
  })

  return (
    <main
      className={cn(
        'flex flex-col gap-6',
        'mx-auto h-dvh w-full max-w-[1600] relative isolate',
        'px-10 pb-10'
      )}
    >
      <Girl />
      <Header />
      <Hero items={items} />
      <Features />
    </main>
  )
}
