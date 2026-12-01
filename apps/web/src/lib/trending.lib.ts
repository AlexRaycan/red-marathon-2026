import { trendingTitles } from '@app/api'
import { cacheLife } from 'next/cache'

import './api'

export const fetchTrending = async () => {
  'use cache'
  cacheLife('hours')

  const { data } = await trendingTitles({ take: 6 })

  return data.filter(item => item.coverUrl)
}
