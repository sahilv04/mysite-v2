'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { scrollToElement } from '@/lib/utils'

/**
 * Footer Component
 * Footer with back-to-top button and copyright
 */
export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-white/10 backdrop-blur-xl bg-white/5 py-8 mt-20">
      <Container>
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Copyright */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-sm text-text-secondary"
          >
            <p>
              © {currentYear} Sahil Verma. Crafted with Next.js & React Three Fiber.
            </p>
          </motion.div>

          {/* Back to Top Button */}
          <motion.button
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            onClick={() => scrollToElement('hero', 100)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-accent-cyan hover:bg-white/10 transition-all duration-300"
            aria-label="Back to top"
          >
            Back to Top
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        </div>
      </Container>
    </footer>
  )
}

Footer.displayName = 'Footer'
