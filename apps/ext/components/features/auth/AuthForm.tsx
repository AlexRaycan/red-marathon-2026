import { getApiErrorMessage } from '@app/api'
import { AUTH_CONTENT } from '@app/constants'
import { type TAuthForm, authSchema } from '@app/schemas'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'

import { Button, Input } from '@/components/ui'

import { Paragraph } from '@/components/ui/Paragraph'

import { useSigning } from '@/hooks'

import type { AuthProps } from '@/types'

export const AuthForm = ({ type, onSuccess }: AuthProps) => {
  const content = AUTH_CONTENT[type]

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<TAuthForm>({
    resolver: zodResolver(authSchema)
  })

  const { mutate, isPending, isError, error } = useSigning({
    type,
    onSuccess
  })

  return (
    <form
      className='flex flex-col gap-2'
      onSubmit={handleSubmit(data => mutate({ data }))}
    >
      <Input.Email
        {...register('email')}
        {...(errors.email && { errorMessage: errors.email.message })}
      />
      <Input.Password
        {...(type === 'register' && { autoComplete: 'new-password' })}
        {...(type === 'register' && { placeholder: 'New password' })}
        {...(errors.password && { errorMessage: errors.password.message })}
        {...register('password')}
      />

      {isError && (
        <Paragraph.Error>
          {getApiErrorMessage(error) ?? content.failed}
        </Paragraph.Error>
      )}

      <Button
        type='submit'
        disabled={isPending}
      >
        {isPending ? content.pending : content.submit}
      </Button>
    </form>
  )
}
