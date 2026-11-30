import { PROJECT_NAME } from '@app/constants'

import { APP_STORE_URL } from '@/app.constants'

const NAV_ITEMS = ['Features', 'Explore', 'Community']

export function Header() {
  return (
    <header className={cs}>
      <span>{PROJECT_NAME}</span>

      <nav>
        {NAV_ITEMS.map(item => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
          >
            {item}
          </a>
        ))}

        <a href={APP_STORE_URL}>Get Started</a>
      </nav>
    </header>
  )
}
