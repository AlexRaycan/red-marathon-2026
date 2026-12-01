import { cn } from '@app/utils'

import { Header } from '@/features/header'

import { Features } from '@/pages/landing'

export default function Home() {
  return (
    <main
      className={cn(
        'flex flex-col gap-6 overflow-hidden',
        'mx-auto h-dvh w-full',
        'px-10 pb-10'
      )}
    >
      <Header />

      <div className={cn('flex min-h-0 flex-1 items-center')}></div>

      <Features />
    </main>
  )
}
