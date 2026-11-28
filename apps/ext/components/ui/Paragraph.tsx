import type { ComponentProps } from 'react'

import { cn } from '@/utils'

const ParagraphBase = ({
  className,
  children,
  ...restProps
}: ComponentProps<'p'>) => {
  return (
    <p
      className={cn('text-xs', className)}
      {...restProps}
    >
      {children}
    </p>
  )
}

const ParagraphError = ({
  className,
  children,
  ...restProps
}: ComponentProps<'p'>) => {
  return (
    <ParagraphBase
      className={cn(' text-danger', className)}
      {...restProps}
    >
      {children}
    </ParagraphBase>
  )
}

export const Paragraph = Object.assign(ParagraphBase, {
  Error: ParagraphError
})
