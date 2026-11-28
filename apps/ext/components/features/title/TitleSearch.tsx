import { useSearchTitle } from '@app/hooks'
import { useSearchFilterStore } from '@app/store'
import { useQuery } from '@tanstack/react-query'

import { Input, Paragraph } from '@/components/ui'

import { getPageTitle } from '@/lib'

import { TitleCard } from './TitleCard'
import { TitleSkeleton } from './TitleSkeleton'

export const TitleSearch = () => {
  const [manualQuery, setManualQuery] = useState<string | null>(null)

  const { data: page, isPending: isPageLoading } = useQuery({
    queryKey: ['page-title'],
    queryFn: getPageTitle,
    staleTime: Infinity
  })

  const isManual = manualQuery !== null || (!!page && !page.isSupported)

  const query = isManual ? (manualQuery ?? '') : (page?.title ?? '')

  const { setYearFrom, setYearTo } = useSearchFilterStore()

  const { results, setType, refetch, isFetching, emptyText, type, isError } =
    useSearchTitle(query)

  const visible = isManual ? results : results.slice(0, 1)
  const isLoading = isPageLoading || isFetching

  useEffect(() => {
    console.log(page)

    if (page?.types) {
      setType(page.types)
    }

    if (page?.year) {
      setYearFrom(page.year - 1)
      setYearTo(page.year + 1)
    }
  }, [page])

  return (
    <section className='flex flex-col gap-3'>
      {isManual && (
        <Input
          type='search'
          autoFocus
          value={manualQuery ?? ''}
          placeholder='Search movies, games, books...'
          onChange={e => setManualQuery(e.target.value)}
        />
      )}

      {isLoading && <TitleSkeleton />}

      {isError && (
        <Paragraph.Error>
          Search failed.{' '}
          <button
            className='underline'
            onClick={() => refetch()}
          >
            Retry
          </button>
        </Paragraph.Error>
      )}

      {!isLoading && !isError && !visible.length && (
        <Paragraph className='text-fg-dim'>{emptyText}</Paragraph>
      )}

      {!isLoading &&
        visible.map(item => (
          <TitleCard
            key={item.key}
            item={item}
            source={page?.source}
          />
        ))}

      {!isManual && !isPageLoading && (
        <button
          className='self-start text-xs text-fg-dim underline'
          onClick={() => setManualQuery(page?.title ?? '')}
        >
          Not this one? Search manually
        </button>
      )}
    </section>
  )
}
