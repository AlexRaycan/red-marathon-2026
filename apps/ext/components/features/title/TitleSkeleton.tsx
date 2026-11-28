export const TitleSkeleton = () => (
  <div className='flex animate-pulse flex-col gap-3'>
    <div className='flex gap-3'>
      <div className='h-28 w-20 shrink-0 rounded-md bg-card' />
      <div className='flex flex-1 flex-col gap-2'>
        <div className='h-5 w-3/4 rounded-sm bg-card' />
        <div className='h-4 w-1/2 rounded-sm bg-card' />
        <div className='h-4 w-full rounded-sm bg-card' />
        <div className='h-4 w-5/6 rounded-sm bg-card' />
      </div>
    </div>
    <div className='h-10 rounded-md bg-card' />
  </div>
)
