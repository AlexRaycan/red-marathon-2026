import { DiscoverItemResponse } from '@app/api'
import { cn } from '@app/utils'
import Image from 'next/image'

interface PostersGridProps {
  items: DiscoverItemResponse[]
}

export function PostersGrid({ items }: PostersGridProps) {
  return (
    <div
      className={cn(
        'grid grid-cols-2 gap-4 sm:grid-cols-3',
        'lg:[&>*:nth-child(3n+2)]:translate-y-8',
        'lg:[&>*:nth-child(3n+3)]:-translate-y-4',
        'mt-4 mb-8'
      )}
    >
      {items.map(item => {
        return (
          <article
            key={item.key}
            className={cn(
              'relative aspect-2/3 overflow-hidden rounded-lg',
              ' bg-card'
            )}
          >
            <Image
              src={item.coverUrl!}
              alt={item.name}
              loading='eager'
              fill
              unoptimized
              sizes='(min-width: 640px) 200px, 45vw'
              className='object-cover'
            />

            <div
              className={cn(
                'absolute inset-x-0 bottom-0',
                'p-3 pt-10',
                'bg-linear-to-t from-surface-base to-transparent'
              )}
            >
              <p className='truncate text-sm font-semibold'>{item.name}</p>

              {item.rating !== null && item.rating !== 0 && (
                <p className='text-xs text-fg-muted'>
                  {item.rating.toFixed(1)}
                </p>
              )}
            </div>
          </article>
        )
      })}
    </div>
  )
}
