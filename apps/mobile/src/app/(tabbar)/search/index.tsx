import { PLACEHOLDER_TEXT } from '@app/constants'
import { useSearchTitle } from '@app/hooks'
import { FONT_SIZE, SPACINGS } from '@app/tokens'
import { Stack } from 'expo-router'
import { useState } from 'react'
import { StyleSheet } from 'react-native'

import { Screen, ViewLayout } from '@/components/ui'

import { TitlesGrid, Toolbar, TypeFilter } from '@/components/elements'
import { SearchFiltersButton } from '@/components/screens/search'

import { useScrollAnimation } from '@/hooks'

// FIXME: fix android version
export default function Search() {
  const [query, setQuery] = useState('')

  const { results, setType, isFetching, emptyText, type } =
    useSearchTitle(query)

  const { scrollY, scrollHandler } = useScrollAnimation()

  return (
    <Screen>
      <Stack.Title>Search</Stack.Title>
      <Stack.SearchBar
        placement='automatic'
        placeholder={PLACEHOLDER_TEXT.search}
        onChangeText={event => setQuery(event.nativeEvent.text)}
      />

      <ViewLayout.Root>
        {/* Add skeleton */}
        <TitlesGrid
          titles={results}
          getTitle={title => title}
          keyExtractor={title => title.key}
          options={{
            isPending: isFetching,
            emptyText
          }}
          onScroll={scrollHandler}
        />
      </ViewLayout.Root>

      <Toolbar
        scrollY={scrollY}
        withGradient
        leftSide='Search'
        titleSize={FONT_SIZE['3xl']}
        rightSide={<SearchFiltersButton />}
        gradientLocations={[0.0, 0.8, 1]}
        style={styles.toolbar}
      >
        <TypeFilter
          value={type ?? null}
          onChange={setType}
        />
      </Toolbar>
    </Screen>
  )
}

const styles = StyleSheet.create({
  toolbar: {
    gap: SPACINGS[4]
  }
})
