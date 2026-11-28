import { useSearchTitles } from '@app/api'
import { EMPTY_TEXT, MIN_QUERY_LENGTH } from '@app/constants'
import { useSearchFilterStore } from '@app/store'
import type { TTitleType } from '@app/types'
import { useState } from 'react'

import { useDebouncedValue } from './useDebouncedValue'

export function useSearchTitle(query: string) {
  const [type, setType] = useState<TTitleType[] | TTitleType | null>()

  const filters = useSearchFilterStore()

  const debouncedQuery = useDebouncedValue(query.trim())
  const { genres, yearFrom, yearTo } = useDebouncedValue(filters) // Debounce filters to avoid excessive API calls

  const isQueryValid = debouncedQuery.length >= MIN_QUERY_LENGTH

  const { data, refetch, isFetching, isError } = useSearchTitles(
    {
      q: debouncedQuery,
      type: type ? (Array.isArray(type) ? type : [type]) : undefined,
      genre: genres.length ? genres : undefined,
      yearFrom: yearFrom ?? undefined,
      yearTo: yearTo ?? undefined
    },
    {
      query: { enabled: isQueryValid }
    }
  )

  const results = isQueryValid && data?.status === 200 ? data.data : []

  const texts = EMPTY_TEXT.search
  const emptyText = !isQueryValid
    ? texts.default
    : isFetching
      ? texts.process
      : texts.empty

  return {
    results,
    type,
    emptyText,
    isFetching,
    isError,
    refetch,
    setType
  }
}
