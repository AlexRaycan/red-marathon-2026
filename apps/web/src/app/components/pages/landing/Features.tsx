import { cn } from '@app/utils'
import { Globe2, Lock, type LucideIcon, Sparkles } from 'lucide-react'

interface IFeature {
  icon: LucideIcon
  title: string
  text: string
}

const MAIN_FEATURE: IFeature = {
  icon: Sparkles,
  title: 'AI recommendations',
  text: 'Smart picks that understand your taste.'
}

const SECONDARY_FEATURES: IFeature[] = [
  {
    icon: Lock,
    title: 'Private profile',
    text: 'Only for you'
  },
  {
    icon: Globe2,
    title: 'Public profile',
    text: 'Share with the World'
  }
]

export function Features() {
  return (
    <section
      id='features'
      className={cn(
        'flex flex-col gap-6 relative',
        'lg:flex-row lg:items-center lg:justify-between',
        'rounded-lg p-6',
        'border border-border/40',
        'bg-secondary/40 backdrop-blur',
        'lg:flex-row lg:items-center lg:justify-between'
      )}
    >
      <div className={cn('flex items-center gap-5')}>
        <div
          className={cn(
            'flex items-center justify-center',
            'size-11 shrink-0 rounded-full',
            'bg-secondary text-fg'
          )}
        >
          <MAIN_FEATURE.icon className='size-5' />
        </div>

        <div
          key={MAIN_FEATURE.title}
          className={cn('flex flex-col max-w-md gap-1')}
        >
          <h2 className={cn('text-lg font-semibold')}>{MAIN_FEATURE.title}</h2>
          <p className={cn('text-sm text-fg-muted')}>{MAIN_FEATURE.text}</p>
        </div>
      </div>

      <ul className={cn('flex gap-8')}>
        {SECONDARY_FEATURES.map(({ icon: Icon, title, text }) => (
          <li
            key={title}
            className={cn('flex items-center gap-3')}
          >
            <div
              className={cn(
                'flex items-center justify-center',
                'size-9 shrink-0 rounded-full',
                'bg-secondary text-fg'
              )}
            >
              <Icon className='size-4' />
            </div>

            <div>
              <h3 className={cn('text-sm font-semibold')}>{title}</h3>
              <p className={cn('text-xs text-fg-dim')}>{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
