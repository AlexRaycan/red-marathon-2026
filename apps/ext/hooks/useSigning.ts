import { useMobileLogin, useMobileRegister } from '@app/api'

import { saveTokens } from '@/lib/tokens'

import type { AuthProps } from '@/types'

export function useSigning({ type, onSuccess }: AuthProps) {
  const hookAuth = type === 'login' ? useMobileLogin : useMobileRegister

  const { mutate, isPending, error, isError } = hookAuth({
    mutation: {
      onSuccess: async ({ data }) => {
        await saveTokens(data.accessToken, data.refreshToken)
        onSuccess()
      }
    }
  })

  return { mutate, isPending, isError, error }
}
