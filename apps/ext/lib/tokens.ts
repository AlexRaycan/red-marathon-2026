import { STORAGE_KEYS } from '@app/constants'

const read = async (key: string) =>
  ((await browser.storage.local.get(key))[key] as string | undefined) ?? null

const ACCESS_TOKEN = STORAGE_KEYS.TOKENS.ACCESS
const REFRESH_TOKEN = STORAGE_KEYS.TOKENS.REFRESH

export const getAccessToken = () => read(ACCESS_TOKEN)
export const getRefreshToken = () => read(REFRESH_TOKEN)

export const saveTokens = async (accessToken: string, refreshToken: string) => {
  void browser.storage.local.set({
    [ACCESS_TOKEN]: accessToken,
    [REFRESH_TOKEN]: refreshToken
  })
}

export const clearTokens = async () => {
  void browser.storage.local.remove([ACCESS_TOKEN, REFRESH_TOKEN])
}
