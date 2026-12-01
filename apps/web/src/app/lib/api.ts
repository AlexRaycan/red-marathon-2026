import { configureApi } from '@app/api'

configureApi({
  baseUrl: process.env.NEXT_PUBLIC_API_URL!,
  getToken: async () => null
})
