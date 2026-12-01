import { PROJECT_NAME } from '@app/constants'
import { cn } from '@app/utils'
import Link from 'next/link'

import { APP_STORE_URL } from '@/app.constants'

const NAV_ITEMS = ['Features', 'Explore', 'Community']

export function Header() {
  return (
    <header className={cn('flex items-center justify-between py-6')}>
      <span className={cn('text-xl font-semibold')}>{PROJECT_NAME}</span>

      <nav className={cn('flex items-center gap-8 text-sm')}>
        {NAV_ITEMS.map(item => (
          <Link
            key={item}
            href={`/${item.toLowerCase()}`}
            className={cn('hidden text-fg-muted hover:text-fg sm:block')}
          >
            {item}
          </Link>
        ))}

        <a
          href={APP_STORE_URL}
          target='_blank'
          className={cn(
            'rounded-md px-5 py-2.5',
            'bg-accent font-medium',
            'hover:bg-accent/80'
          )}
        >
          Get Started
        </a>
      </nav>
    </header>
  )
}
