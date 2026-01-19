'use client'

import React from 'react'
import { motion, MotionProps } from 'framer-motion'
import { cn } from '@/lib/utils'

interface ButtonProps extends MotionProps {
  children: React.ReactNode
  variant?: 'primary' | 'secondary' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  disabled?: boolean
  loading?: boolean
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
  href?: string
}

const variantClasses = {
  primary:
    'bg-gradient-to-r from-accent-cyan to-accent-blue text-white font-semibold shadow-glow hover:shadow-glow-lg',
  secondary:
    'bg-gradient-to-r from-accent-gold to-accent-cyan text-gray-900 font-semibold shadow-glow-gold',
  outline: 'border-2 border-accent-cyan text-accent-cyan hover:bg-accent-cyan hover:text-gray-900',
}

const sizeClasses = {
  sm: 'px-4 py-2 text-sm rounded-lg',
  md: 'px-6 py-3 text-base rounded-xl',
  lg: 'px-8 py-4 text-lg rounded-2xl',
}

/**
 * Button Component
 * Reusable button with multiple variants and sizes
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      variant = 'primary',
      size = 'md',
      className,
      disabled = false,
      loading = false,
      onClick,
      type = 'button',
      href,
      ...motionProps
    },
    ref
  ) => {
    const baseClasses =
      'font-medium transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed'

    const buttonClasses = cn(
      baseClasses,
      variantClasses[variant],
      sizeClasses[size],
      'relative overflow-hidden',
      className
    )

    const content = (
      <>
        {loading && (
          <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
        )}
        {children}
      </>
    )

    if (href) {
      return (
        <motion.a
          href={href}
          className={buttonClasses}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          {...motionProps}
        >
          {content}
        </motion.a>
      )
    }

    return (
      <motion.button
        ref={ref}
        type={type}
        onClick={onClick}
        disabled={disabled || loading}
        className={buttonClasses}
        whileHover={disabled ? undefined : { scale: 1.05 }}
        whileTap={disabled ? undefined : { scale: 0.95 }}
        {...motionProps}
      >
        <span className="relative z-10">{content}</span>
      </motion.button>
    )
  }
)

Button.displayName = 'Button'
