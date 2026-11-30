import { cn } from '@app/utils'
import type { ComponentProps } from 'react'

import { Paragraph } from './Paragraph'

interface Props extends ComponentProps<'input'> {
  errorMessage?: string
}

const InputBase = ({ errorMessage, className, ...restProps }: Props) => {
  return (
    <div className='flex flex-col gap-1'>
      <input
        className={cn(
          'w-full rounded-md border border-border bg-card px-3 py-2 text-fg placeholder:text-fg-dim',
          className
        )}
        {...restProps}
      />

      {errorMessage && errorMessage.trim().length > 0 && (
        <Paragraph.Error>{errorMessage}</Paragraph.Error>
      )}
    </div>
  )
}

const InputEmail = ({
  errorMessage,
  autoComplete = 'email',
  placeholder = 'Email',
  ...restProps
}: Props) => {
  return (
    <InputBase
      type='email'
      autoComplete={autoComplete}
      placeholder={placeholder}
      {...restProps}
    />
  )
}

const InputPassword = ({
  errorMessage,
  autoComplete = 'current-password',
  placeholder = 'Password',
  ...restProps
}: Props) => {
  return (
    <InputBase
      type='password'
      autoComplete={autoComplete}
      placeholder={placeholder}
      {...restProps}
    />
  )
}

export const Input = Object.assign(InputBase, {
  Email: InputEmail,
  Password: InputPassword
})
