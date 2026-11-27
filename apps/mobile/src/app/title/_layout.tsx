import { useRatingStore } from '@app/store'
import { Stack, router } from 'expo-router'
import { Home } from 'lucide-react-native'

import { FloatingButton, ViewLayout } from '@/components/ui'

export default function TitleLayout() {
  const clearReviewInStore = useRatingStore(state => state.removeReviews)

  const handleGoHomeButton = () => {
    clearReviewInStore()
    router.dismissTo('/')
  }

  return (
    <ViewLayout.Root>
      <Stack screenOptions={{ headerShown: false }} />

      <FloatingButton
        icon={Home}
        onPress={handleGoHomeButton}
      />
    </ViewLayout.Root>
  )
}
