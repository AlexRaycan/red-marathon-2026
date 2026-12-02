import { cn } from '@app/utils'
import { type VariantProps } from 'class-variance-authority'
import Link from 'next/link'
import type { ComponentPropsWithoutRef } from 'react'

import { buttonVariants } from './button.data'

type ButtonProps = VariantProps<typeof buttonVariants> &
  (
    | (ComponentPropsWithoutRef<'button'> & { href?: never; external?: never })
    | (ComponentPropsWithoutRef<'a'> & { href: string; external: true })
    | (ComponentPropsWithoutRef<typeof Link> & { external?: false })
  )

export function Button({
  size,
  variant,
  tone,
  className,
  ...props
}: ButtonProps) {
  const classes = cn(buttonVariants({ size, variant, tone }), className)

  if (props.href === undefined) {
    return (
      <button
        type='button'
        {...props}
        className={classes}
      />
    )
  }

  const { external, href, ...linkProps } = props

  if (external) {
    return (
      <a
        {...linkProps}
        href={href}
        className={classes}
      />
    )
  }

  return (
    <Link
      {...linkProps}
      href={href}
      className={classes}
    />
  )
}
