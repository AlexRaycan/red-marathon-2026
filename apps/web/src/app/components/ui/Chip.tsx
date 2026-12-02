import { cn } from '@app/utils'
import { LucideIcon } from 'lucide-react'
import { ComponentPropsWithoutRef } from 'react'

type ButtonProps = ComponentPropsWithoutRef<'button'>
type DivProps = ComponentPropsWithoutRef<'div'>

type ChipProps = {
  icon?: LucideIcon
  label?: string
  isSelected?: boolean
} & (
  | (ButtonProps & {
      onClick: NonNullable<ButtonProps['onClick']>
    })
  | (Omit<DivProps, 'onClick'> & {
      onClick?: never
    })
)

export function Chip({
  icon: Icon,
  label,
  isSelected,
  children,
  className,
  ...props
}: ChipProps) {
  const isInteractive = props.onClick !== undefined

  const classnames = cn(
    'flex gap-2 items-center',
    'rounded-full pl-4 pr-5 h-11',
    'border border-border/40',
    'bg-secondary/40 backdrop-blur',
    'text-sm font-medium text-fg',
    isInteractive && 'cursor-pointer hover:bg-secondary/60',
    isSelected && 'border-accent/30 bg-accent/20 text-fg',
    isInteractive && isSelected && 'hover:bg-accent/30',
    className
  )

  const content = (
    <>
      {Icon && (
        <Icon className={cn('size-4 text-fg-muted', isSelected && 'text-fg')} />
      )}
      {label && <span className='pointer-events-none'>{label}</span>}
      {children}
    </>
  )

  if (isInteractive) {
    const { type = 'button', ...buttonProps } = props

    return (
      <button
        {...buttonProps}
        type={type}
        className={classnames}
      >
        {content}
      </button>
    )
  }

  return (
    <div
      {...props}
      className={classnames}
    >
      {content}
    </div>
  )
}
