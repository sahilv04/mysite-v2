'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { pageTransitionVariants } from '@/lib/animations'

interface PageTransitionProps {
  children: React.ReactNode
  className?: string
}

/**
 * PageTransition Component
 * Wrapper for smooth page entrance/exit animations
 */
export const PageTransition: React.FC<PageTransitionProps> = ({
  children,
  className,
}) => {
  return (
    <motion.div
      initial="initial"
      animate="animate"
      exit="exit"
      variants={pageTransitionVariants}
      className={className}
    >
      {children}
    </motion.div>
  )
}

PageTransition.displayName = 'PageTransition'
