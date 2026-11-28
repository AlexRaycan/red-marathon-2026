import {
  invalidateTitleState,
  useRemoveFromLibrary,
  useSetTitleStatus,
  useUserTitle
} from '@app/api'
import {
  ADD_TO_LIBRARY_ACTION,
  LIBRARY_STATUS_ACTIONS,
  WRITE_REVIEW_ACTION
} from '@app/constants'
import { useRatingStore } from '@app/store'
import type { TLibraryStatus } from '@app/types'
import { formatProgress } from '@app/utils'
import { useQueryClient } from '@tanstack/react-query'

import { useAuth } from './useAuth'

export function useLibraryStatus(key: string) {
  const queryClient = useQueryClient()

  const { isAuthenticated } = useAuth()

  const { data: myState } = useUserTitle(key, {
    query: {
      enabled: isAuthenticated
    }
  })

  const onSettled = () => invalidateTitleState(queryClient, key)

  const {
    mutate: setStatusMutation,
    variables: statusVariables,
    isPending: isPendingStatus,
    isSuccess: isSuccessStatus,
    isError: isErrorStatus
  } = useSetTitleStatus({
    mutation: { onSettled: onSettled }
  })

  const {
    mutate: removeMutation,
    isPending: isPendingRemoving,
    isSuccess: isSuccessRemoving,
    isError: isErrorRemoving
  } = useRemoveFromLibrary({ mutation: { onSettled } })

  const isPending = isPendingStatus || isPendingRemoving
  const isSuccess = isSuccessStatus || isSuccessRemoving
  const isError = isErrorStatus || isErrorRemoving

  const pendingStatus = isPendingStatus
    ? statusVariables?.data.status
    : undefined
  const savedStatus = myState?.data.libraryEntry?.status ?? null
  const status = isPendingRemoving ? null : (pendingStatus ?? savedStatus)

  const isCompletedStatus = status === 'COMPLETED'

  const setStatus = (status: TLibraryStatus) => {
    setStatusMutation({
      key,
      data: {
        status
      }
    })
  }

  const removeFromLibrary = () => {
    removeMutation({ key })
  }

  const action = status
    ? !isCompletedStatus
      ? LIBRARY_STATUS_ACTIONS[status]
      : WRITE_REVIEW_ACTION
    : ADD_TO_LIBRARY_ACTION

  const userRating = useRatingStore(state => state.userReviews?.[key])
  const reviewButtonLabel = `${userRating?.text ? 'Edit' : 'Write'} a Review`
  const libraryStatusButtonLabel = isCompletedStatus
    ? reviewButtonLabel
    : action.label

  return {
    isAuthenticated,
    status,
    action,
    libraryStatusButtonLabel,
    isCompletedStatus,
    rating: myState?.data.review?.rating ?? null,
    progress: formatProgress(
      myState?.data.libraryEntry?.progress ?? null,
      myState?.data.libraryEntry?.progressUnit ?? null
    ),
    isPending,
    isSuccess,
    isError,
    setStatus,
    removeFromLibrary
  }
}
