import { type ExternalTitleResponse, SetLibraryStatusDtoStatus } from '@app/api'
import { ADD_TO_LIBRARY_ACTION, TYPE_LABELS } from '@app/constants'
import { useLibraryStatus } from '@app/hooks'
import { cn } from '@app/utils'

import { Button } from '@/components/ui'

import type { ISource } from '@/types'

interface Props {
  item: ExternalTitleResponse
  source?: Omit<ISource, 'types'>
}

export const TitleCard = ({ item, source }: Props) => {
  const { status, setStatus, isPending, isSuccess, isError } = useLibraryStatus(
    item.key
  )

  const year = item.releaseDate?.slice(0, 4)
  const meta = [year, TYPE_LABELS[item.type]].filter(Boolean).join(' • ')

  const isTitleAdded = status !== null
  const baseLabel = isTitleAdded ? 'In Library' : ADD_TO_LIBRARY_ACTION.label
  const label = isSuccess
    ? baseLabel
    : isError
      ? 'Retry'
      : isPending
        ? 'Adding...'
        : baseLabel

  return (
    <article className='flex flex-col gap-3 rounded-lg border border-border bg-card/40 p-3'>
      <div className='flex gap-3'>
        {item.coverUrl && (
          <img
            src={item.coverUrl}
            alt='Title cover in library'
            className='h-32 w-20 shrink-0 rounded-md object-cover'
          />
        )}

        <div className='flex min-w-0 flex-1 flex-col gap-1'>
          <h2 className='text-lg font-semibold line-clamp-2'>{item.name}</h2>
          <p className='text-fg-muted'>{meta}</p>

          {source && (
            <p className={cn('font-semibold text-xs', source.color)}>
              {source.label}
            </p>
          )}

          <Button
            variant={isTitleAdded ? 'secondary' : 'primary'}
            disabled={isPending || isTitleAdded}
            options={{ withAccent: true }}
            className='mt-2'
            onClick={() => {
              setStatus(SetLibraryStatusDtoStatus.PLANNED)
            }}
          >
            {label}
          </Button>
        </div>
      </div>
    </article>
  )
}
