import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css'
      }
    }
  },
  transpilePackages: [
    '@app/api',
    '@app/constants',
    '@app/hooks',
    '@app/schemas',
    '@app/tokens',
    '@app/types',
    '@app/utils'
  ]
}

export default nextConfig
