import { cn } from '@app/utils'
import type { ComponentProps } from 'react'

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
