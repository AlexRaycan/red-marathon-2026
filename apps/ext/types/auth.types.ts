import type { AUTH_CONTENT } from '@app/constants'

export interface AuthProps {
  type: keyof typeof AUTH_CONTENT
  onSuccess: () => void
}
