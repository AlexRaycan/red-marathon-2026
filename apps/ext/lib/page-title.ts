import type { ISource } from '@/types'

const SITE_SUFFIX =
  /\s*[---|:]\s*(Кинопоиск|Kinopoisk|IMDb|Steam|PlayStation|Goodreads).*$/i

const SITE_PREFIX = /^(Save|Купить|Buy)\s+/i

// const YEAR = /[([](?:[^)\]\d]*)(\d{4})[^)\]]*[)\]]/
const YEAR_CLEAN = /\s*[([]\d{4}[)\]]/g

const NOISE =
  /\s+on Steam$|\s+(PS[45])(\s*&\s*PS[45])?$|\s+(фильм|сериал|мультфильм|аниме)?,?\s*\d{4}$|[™®]/gi

const YEAR = /[([,]\s*(?:[^)\]\d]*)(\d{4})/

const KINO_WATCH_TITLE_SEPARATOR = /\s+\/\s+/

const SITES: Record<string, ISource> = {
  'kinopoisk.ru': {
    label: 'Кинопоиск',
    color: 'text-[#ff6a1a]',
    types: ['MOVIE', 'TV_SHOW', 'ANIME'],
    originalTitleSelector: '[class*="originalTitle"]'
  },
  'imdb.com': {
    label: 'IMDb',
    color: 'text-[#f5c518]',
    types: ['MOVIE', 'TV_SHOW']
  },
  'store.steampowered.com': {
    label: 'Steam',
    color: 'text-[#66c0f4]',
    types: ['GAME']
  },
  'store.playstation.com': {
    label: 'PlayStation Store',
    color: 'text-[#4a8df5]',
    types: ['GAME']
  },
  'goodreads.com': {
    label: 'Goodreads',
    color: 'text-[#d8b88a]',
    types: ['BOOK']
  },
  'kino.watch': {
    label: 'Кинопаб',
    color: 'text-[#2ac07f]',
    types: ['ANIME', 'MOVIE', 'TV_SHOW']
  }
}

async function getOriginalTitle(
  tabId?: number,
  selector?: string
): Promise<string | null> {
  if (!tabId || !selector) return null

  const [results] = await browser.scripting.executeScript({
    target: { tabId },
    func: (value: string) =>
      document.querySelector(value)?.textContent?.trim() ?? null,
    args: [selector]
  })

  return results?.result ?? null
}

async function getYearFromKinoWatch(tabId?: number): Promise<string | null> {
  if (tabId === undefined) return null

  const results = await browser.scripting.executeScript({
    target: { tabId },
    func: () => {
      const dtArray = Array.from(document.querySelectorAll('dt'))
      const yearDt = dtArray.find(el => el.textContent?.trim() === 'Год выхода')

      return yearDt?.nextElementSibling?.textContent?.trim() ?? null
    }
  })

  return results[0]?.result ?? null
}

function getKinoWatchTitle(title: string) {
  const [russianTitle, englishTitle] = title.split(
    KINO_WATCH_TITLE_SEPARATOR,
    2
  )

  return englishTitle?.trim() ?? russianTitle?.trim()
}

// TODO: get year from the steam and PS store

export const getPageTitle = async () => {
  const [tab] = await browser.tabs.query({ active: true, currentWindow: true })
  const host = tab?.url ? new URL(tab.url).hostname : ''
  const hostKey = Object.keys(SITES).find(item => host.endsWith(item))

  const site = hostKey ? SITES[hostKey] : undefined

  const rawTitle = tab?.title ?? ''
  let year = YEAR.exec(rawTitle)?.[1]

  let pageTitle = (tab?.title ?? '')
    .replace(SITE_PREFIX, '')
    .replace(SITE_SUFFIX, '')
    .replace(YEAR_CLEAN, '')
    .replace(NOISE, '')
    .trim()

  const originalTitle =
    tab?.id && site?.originalTitleSelector
      ? await getOriginalTitle(tab.id, site.originalTitleSelector)
      : null

  if (host.endsWith('kino.watch')) {
    pageTitle = getKinoWatchTitle(pageTitle) ?? pageTitle
    year = (await getYearFromKinoWatch(tab?.id)) ?? year
  }

  return {
    title: originalTitle ?? pageTitle,
    year: year ? Number(year) : undefined,
    types: site?.types,
    source: site && { label: site.label, color: site.color },
    isSupported: !!site
  }
}
