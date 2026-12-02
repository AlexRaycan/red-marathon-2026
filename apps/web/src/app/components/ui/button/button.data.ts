import { cva } from 'class-variance-authority'

export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold',
  {
    variants: {
      size: {
        sm: 'h-11 px-5 text-sm',
        lg: 'h-14 px-8 text-base'
      },
      variant: {
        solid: null,
        outline: 'border backdrop-blur',
        subtle: 'border backdrop-blur'
      },
      tone: {
        neutral: null,
        accent: 'text-fg'
      }
    },
    compoundVariants: [
      {
        variant: 'solid',
        tone: 'neutral',
        class: 'bg-primary text-secondary hover:bg-primary/80'
      },
      {
        variant: 'solid',
        tone: 'accent',
        class: 'bg-accent hover:bg-accent/80'
      },
      {
        variant: 'outline',
        tone: 'neutral',
        class: 'border-border text-fg-muted hover:bg-border/40 hover:text-fg'
      },
      {
        variant: 'outline',
        tone: 'accent',
        class: 'border-accent hover:bg-accent/20'
      },
      {
        variant: 'subtle',
        tone: 'neutral',
        class:
          'border-border/40 bg-secondary/40 text-fg-primary hover:bg-secondary/60'
      },
      {
        variant: 'subtle',
        tone: 'accent',
        class: 'border-accent/30 bg-accent/20 hover:bg-accent/30'
      }
    ],
    defaultVariants: {
      size: 'sm',
      variant: 'solid',
      tone: 'neutral'
    }
  }
)
