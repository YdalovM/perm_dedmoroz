import React from 'react'
import { cn } from '@/lib/utils'

interface DividerProps {
  className?: string
  orientation?: 'horizontal' | 'vertical'
}

const Divider: React.FC<DividerProps> = ({ className, orientation = 'horizontal' }) => {
  return (
    <div
      className={cn(
        'bg-gold/20',
        orientation === 'horizontal' ? 'h-px w-full' : 'h-full w-px',
        className
      )}
    />
  )
}

export default Divider
