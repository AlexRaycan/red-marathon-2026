'use client'
import { cn } from '@app/utils'
import { Eye, EyeOff } from 'lucide-react'
import { ComponentProps, ReactNode, useState } from 'react'

interface InputProps extends ComponentProps<'input'> {
  error?: string
  suffix?: ReactNode
}

function InputBase({ error, suffix, type, ref, ...props }: InputProps) {
  return (
    <div className={cn('flex flex-col gap-2')}>
      <div
        className={cn(
          'flex h-14 items-center px-5 rounded-full',
          'ring ring-border bg-card/40 backdrop-blur',
          'focus-within:ring-accent',
          error && 'ring-danger focus-within:ring-danger'
        )}
      >
        <input
          ref={ref}
          type={type ?? 'text'}
          aria-invalid={!!error}
          className={cn(
            'flex-1 min-w-0',
            'bg-transparent outline-none',
            'text-lg placeholder:text-fg-dim'
          )}
          {...props}
        />

        {suffix}
      </div>

      {error && (
        <p
          role='alert'
          className='px-2 text-sm text-danger'
        >
          {error}
        </p>
      )}
    </div>
  )
}

function InputPassword({ suffix, autoComplete, ...props }: InputProps) {
  const [isHidden, setIsHidden] = useState(true)

  const hideButton = (
    <button
      type='button'
      aria-label={isHidden ? 'Show password' : 'Hide password'}
      className={cn('text-fg-dim hover:text-fg')}
      onClick={() => setIsHidden(prev => !prev)}
    >
      {isHidden ? <Eye className='size-5' /> : <EyeOff className='size-5' />}
    </button>
  )

  return (
    <InputBase
      suffix={suffix ?? hideButton}
      type={isHidden ? 'password' : 'text'}
      autoComplete={autoComplete ?? 'current-password'}
      {...props}
    />
  )
}

export const Input = Object.assign(InputBase, {
  Password: InputPassword
})
