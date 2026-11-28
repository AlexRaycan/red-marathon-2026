import { PROJECT_NAME } from '@app/constants'
import { LogOut } from 'lucide-react'
import { useState } from 'react'

import { Button } from '@/components/ui'

import { AuthForm, TitleSearch } from '@/components/features'

import { configureExtensionApi } from '@/lib'
import { getAccessToken } from '@/lib/tokens'

// https://www.imdb.com/title/tt35538033/
function App() {
  const [isAuth, setIsAuth] = useState<boolean | null>(null)

  useEffect(() => {
    configureExtensionApi(() => setIsAuth(false))
    void getAccessToken().then(token => setIsAuth(!!token))
  }, [])

  if (isAuth === null) return null

  return (
    <main className='flex flex-col gap-3 p-3'>
      <header className='flex items-center gap-2'>
        <img
          src='/icon/48.png'
          alt='extensions logo'
          className='size-7 rounded-md'
        />
        <h1 className='flex-1 text-lg font-semibold'>{PROJECT_NAME}</h1>

        <Button
          variant='transparent'
          icon={LogOut}
        />
      </header>

      {isAuth ? (
        <TitleSearch />
      ) : (
        <AuthForm
          type='login'
          onSuccess={() => setIsAuth(true)}
        ></AuthForm>
      )}
    </main>
  )
}

export default App
