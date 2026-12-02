import { PROJECT_NAME } from '@app/constants'
import { cn } from '@app/utils'
import Link from 'next/link'

import { APP_STORE_URL } from '@/app.constants'
import { Button } from '@/app/components/ui/button/Button'

const NAV_ITEMS = ['Features', 'Explore', 'Community']

export function Header() {
  return (
    <header className={cn('flex items-center justify-between py-6 relative')}>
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

        <Button
          href={APP_STORE_URL}
          external
          target='_blank'
        >
          Get Started
        </Button>
      </nav>
    </header>
  )
}
