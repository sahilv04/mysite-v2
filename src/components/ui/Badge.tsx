'use client'

import React from 'react'
import { cn } from '@/lib/utils'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info'
  className?: string
}

const variantClasses = {
  default: 'bg-accent-cyan/20 text-accent-cyan border border-accent-cyan/50',
  success: 'bg-green-500/20 text-green-300 border border-green-500/50',
  warning: 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/50',
  error: 'bg-red-500/20 text-red-300 border border-red-500/50',
  info: 'bg-blue-500/20 text-blue-300 border border-blue-500/50',
}

/**
 * Badge Component
 * Small labeled component for categories, tags, and labels
 */
export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  className,
}) => {
  return (
    <span
      className={cn(
        'inline-flex items-center px-3 py-1 rounded-full text-xs font-medium backdrop-blur-sm transition-colors duration-300',
        variantClasses[variant],
        className
      )}
    >
      {children}
    </span>
  )
}

Badge.displayName = 'Badge'
