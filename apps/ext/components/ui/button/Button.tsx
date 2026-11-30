import { cn } from '@app/utils'
import type { LucideIcon } from 'lucide-react'
import type { ComponentProps } from 'react'

import cls from './Button.module.css'

interface Props extends ComponentProps<'button'> {
  variant?: 'primary' | 'secondary' | 'transparent'
  icon?: LucideIcon
  options?: {
    withAccent?: boolean
    iconPlace?: 'left' | 'right'
  }
}

export const Button = ({
  variant = 'primary',
  options,
  type = 'button',
  icon: Icon,
  disabled,
  className,
  children,
  ...restProps
}: Props) => {
  const isIconOnly = !children
  const { withAccent, iconPlace = 'left' } = options ?? {}

  return (
    <button
      type={type}
      disabled={disabled}
      className={cn(
        cls.button,
        Icon && !isIconOnly && [cls.icon, cls[iconPlace]],
        isIconOnly && [cls.icon, cls.only],
        cls[variant],
        withAccent && cls.accent,
        className
      )}
      {...restProps}
    >
      {iconPlace === 'left' && Icon && (
        <Icon className={cn(cls.button__icon)} />
      )}

      {children}

      {iconPlace === 'right' && Icon && (
        <Icon className={cn(cls.button__icon)} />
      )}
    </button>
  )
}
