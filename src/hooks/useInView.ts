/**
 * Custom Hook: useInView
 * Detect when an element enters the viewport
 */

import { useEffect, useRef, useState } from 'react'

interface UseInViewOptions {
  threshold?: number | number[]
  margin?: string
  once?: boolean
}

/**
 * Hook to detect if element is in viewport
 * @param options - Intersection Observer options
 * @returns ref, inView
 */
export const useInView = ({
  threshold = 0.1,
  margin = '0px',
  once = true,
}: UseInViewOptions = {}) => {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    if (!ref.current) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          if (once) {
            observer.unobserve(ref.current!)
          }
        } else if (!once) {
          setInView(false)
        }
      },
      {
        threshold,
        rootMargin: margin,
      }
    )

    observer.observe(ref.current)

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current)
      }
    }
  }, [threshold, margin, once])

  return { ref, inView }
}
