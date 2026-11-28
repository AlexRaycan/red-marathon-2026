import { configureApi } from '@app/api'
import { authTokenSchema } from '@app/schemas'

import {
  clearTokens,
  getAccessToken,
  getRefreshToken,
  saveTokens
} from './tokens'

const baseUrl = import.meta.env.WXT_API_URL

export const configureExtensionApi = (onUnauthorized: () => void) =>
  configureApi({
    baseUrl,
    getToken: getAccessToken,
    onRefresh: async () => {
      const refreshToken = await getRefreshToken()

      if (!refreshToken) return false

      try {
        const response = await fetch(`${baseUrl}/auth/mobile/refresh`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ refreshToken })
        })

        if (!response.ok) return false

        const result = authTokenSchema.safeParse(await response.json())

        if (!result.success) return false

        await saveTokens(result.data.accessToken, result.data.refreshToken)

        return true
      } catch {
        return false
      }
    },
    onUnauthorized: async () => {
      await clearTokens()
      onUnauthorized()
    }
  })
