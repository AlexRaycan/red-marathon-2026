import { useTitle } from '@app/api'
import { useLocalSearchParams } from 'expo-router'
import { StyleSheet } from 'react-native'
import Animated from 'react-native-reanimated'

import { Screen } from '@/components/ui'

import { HeroBackdrop, Toolbar } from '@/components/elements'
import { DetailsInfo, ShareButton } from '@/components/screens/details'

import { useHeroParallax, useSpaces } from '@/hooks'

export default function ItemDetailScreen() {
  const { key } = useLocalSearchParams<{
    key: string
  }>()

  const { data, isPending } = useTitle(key)

  const { scrollY, heroHeight, heroStyle, scrollHandler } = useHeroParallax()
  const { tabbarSpace: bottomSpace } = useSpaces()

  if (isPending || !data || data?.status !== 200) return <Screen />

  const title = data.data

  return (
    <Screen>
      <Toolbar
        scrollY={scrollY}
        isBackButton
        withGradient
        rightSide={<ShareButton title={title} />}
      />

      <Animated.View
        style={[styles.hero, heroStyle]}
        pointerEvents={'none'}
      >
        <HeroBackdrop
          coverUrl={title.coverUrl}
          height={heroHeight}
        />
      </Animated.View>

      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: bottomSpace
        }}
        scrollEventThrottle={16}
        onScroll={scrollHandler}
      >
        <DetailsInfo
          title={title}
          heroHeight={heroHeight}
        />
      </Animated.ScrollView>
    </Screen>
  )
}

const styles = StyleSheet.create({
  hero: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0
  }
})
