import { cn } from '@app/utils'
import Image from 'next/image'

export function Girl() {
  return (
    <div
      className={cn(
        'absolute inset-y-0 left-[20%] right-[29%] -z-10',
        'pointer-events-none hidden',
        'lg:block'
      )}
    >
      <Image
        src='/girl.png'
        alt='Background character'
        fill
        priority
        loading='eager'
        sizes='40vw'
        className='object-cover object-top'
      />

      <div
        className={cn(
          'absolute inset-0',
          'bg-linear-to-r from-surface-base via-transparent to-surface-base/40'
        )}
      />

      <div
        className={cn(
          'absolute inset-0',
          'bg-linear-to-r from-surface-base via-transparent to-surface-base'
        )}
      />
    </div>
  )
}
