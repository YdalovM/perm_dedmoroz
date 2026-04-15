import { cn } from '@/lib/utils'

export interface GoldFadeDividerProps {
  className?: string
}

export function GoldFadeDivider({ className }: GoldFadeDividerProps) {
  return <div className={cn('gold-fade-divider', className)} role="separator" aria-hidden />
}
