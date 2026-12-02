import { DiscoverItemResponse } from '@app/api'
import { cn } from '@app/utils'
import {
  BookOpen,
  Cat,
  Clapperboard,
  Gamepad2,
  type LucideIcon,
  Play,
  Tv2
} from 'lucide-react'

import { PostersGrid } from './PostersGrid'
import { APP_STORE_URL } from '@/app.constants'
import { Button, Chip } from '@/ui'

interface ICategory {
  icon: LucideIcon
  label: string
}

const CATEGORIES_LIST: ICategory[] = [
  {
    icon: Clapperboard,
    label: 'Movies'
  },
  {
    icon: Tv2,
    label: 'Series'
  },
  {
    icon: Cat,
    label: 'Anime'
  },
  {
    icon: BookOpen,
    label: 'Books'
  },
  {
    icon: Gamepad2,
    label: 'Games'
  }
]

interface HeroProps {
  items: DiscoverItemResponse[]
}

export function Hero({ items }: HeroProps) {
  return (
    <section
      className={cn(
        'relative flex flex-1 min-h-0 items-center justify-between gap-12 lg:grid-cols-2'
      )}
    >
      <div className={cn('flex flex-col items-start gap-6 max-w-2xl')}>
        <span
          className={cn(
            'rounded-full px-4 py-1.5',
            'border border-border/40 bg-card/60 backdrop-blur',
            'text-xs text-fg-muted'
          )}
        >
          All your worlds in one place
        </span>

        <h1 className='text-5xl font-bold leading-tight text-fg sm:text-7xl'>
          Watch. Read.
          <br />
          Play.{' '}
          <span
            className={cn(
              'bg-linear-to-r from-accent to-accent/35',
              'bg-clip-text text-transparent'
            )}
          >
            Connect.
          </span>
        </h1>

        <p className='max-w-md text-lg text-fg-muted'>
          Your social network for movie, series, anime, books, and games. Rate,
          track progress, build collections, and share them with friends.
        </p>

        <ul className='flex gap-2'>
          {CATEGORIES_LIST.map(({ label, icon: Icon }) => (
            <li key={label}>
              <Chip
                label={label}
                icon={Icon}
              />
            </li>
          ))}
        </ul>

        <div className='flex flex-wrap gap-3'>
          <Button
            href={APP_STORE_URL}
            external
            size='lg'
            tone='accent'
          >
            Get the App
          </Button>
          <Button
            href='/explore'
            size='lg'
            variant='outline'
          >
            <Play
              aria-hidden='true'
              className='size-4'
            />
            Explore
          </Button>
        </div>
      </div>

      <PostersGrid items={items} />
    </section>
  )
}
