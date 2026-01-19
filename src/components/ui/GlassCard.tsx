'use client'

import React from 'react'
import { motion, MotionProps } from 'framer-motion'
import { cn } from '@/lib/utils'

interface GlassCardProps extends MotionProps {
  children: React.ReactNode
  className?: string
  onClick?: () => void
  hover?: boolean
  intensity?: 'light' | 'base' | 'strong'
}

/**
 * GlassCard Component
 * Reusable glass morphism card with optional hover effects
 */
export const GlassCard = React.forwardRef<HTMLDivElement, GlassCardProps>(
  (
    {
      children,
      className,
      onClick,
      hover = true,
      intensity = 'base',
      ...motionProps
    },
    ref
  ) => {
    const intensityClasses = {
      light: 'backdrop-blur-md bg-white/5 border border-white/10 rounded-xl',
      base: 'backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl shadow-xl shadow-black/20',
      strong: 'backdrop-blur-2xl bg-white/20 border border-white/30 rounded-2xl shadow-2xl shadow-black/30',
    }

    const hoverClasses = hover
      ? 'hover:bg-white/15 hover:shadow-glow transition-all duration-300 cursor-pointer'
      : ''

    return (
      <motion.div
        ref={ref}
        onClick={onClick}
        whileHover={
          hover
            ? {
                scale: 1.02,
                rotateX: 2,
                rotateY: 2,
                transition: { duration: 0.3 },
              }
            : undefined
        }
        className={cn(intensityClasses[intensity], hoverClasses, className)}
        {...motionProps}
      >
        {children}
      </motion.div>
    )
  }
)

GlassCard.displayName = 'GlassCard'
