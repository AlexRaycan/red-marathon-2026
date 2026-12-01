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
import Link from 'next/link'

import { PostersGrid } from './PostersGrid'
import { APP_STORE_URL } from '@/app.constants'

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
        'grid items-center gap-12 lg:grid-cols-2'
        // 'flex-1'
      )}
    >
      <div className='flex flex-col items-start gap-6'>
        <span
          className={cn(
            'rounded-md px-3 py-1.5',
            'border border-border bg-card',
            'text-xs text-fg-muted'
          )}
        >
          All your worlds in one place
        </span>

        <h1 className='text-5xl font-bold leading-tight sm:text-6xl'>
          Watch. Read.
          <br />
          Play. <span className='text-accent'>Connect.</span>
        </h1>

        <p className='max-w-md text-lg text-fg-muted'>
          Your social network for movie, series, anime, books, and games. Rate,
          track progress, build collections, and share them with friends.
        </p>

        <ul className='flex flex-wrap gap-5'>
          {CATEGORIES_LIST.map(({ label, icon: Icon }) => (
            <li
              key={label}
              className={cn(
                'flex flex-col items-center gap-2',
                'text-sm text-fg-muted',
                'hover:text-accent'
              )}
            >
              <div
                className={cn(
                  'flex items-center justify-center',
                  'size-14 rounded-lg',
                  'border border-border bg-accent/15 text-accent',
                  'hover:bg-accent/25 hover:border-accent'
                )}
              >
                <Icon className='size-6' />
              </div>

              {label}
            </li>
          ))}
        </ul>

        <div className='flex flex-wrap gap-3'>
          <a
            href={APP_STORE_URL}
            className={cn(
              'rounded-lg px-8 py-3.5',
              'bg-accent font-medium',
              'hover:bg-accent/80'
            )}
          >
            Get the App
          </a>
          <Link
            href='/explore'
            className={cn(
              'flex items-center gap-2',
              'rounded-lg px-8 py-3.5',
              'border border-border',
              'font-medium text-fg-muted ',
              'hover:bg-border/40 hover:text-fg'
            )}
          >
            <Play className='size-4' />
            Explore
          </Link>
        </div>
      </div>

      <PostersGrid items={items} />
    </section>
  )
}
