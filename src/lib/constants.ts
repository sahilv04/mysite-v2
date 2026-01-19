/**
 * Design System Constants
 * Liquid Glass Luxury Theme
 */

export const COLORS = {
  background: {
    primary: '#0A0E27',
    secondary: '#1E0A3C',
    tertiary: '#161B22',
  },
  accent: {
    gold: '#FFD700',
    blue: '#00D9FF',
    cyan: '#58A6FF',
    red: '#F85149',
    green: '#3FB950',
  },
  text: {
    primary: '#E6EDF3',
    secondary: '#8B949E',
    muted: '#6E7681',
  },
  glass: {
    light: 'rgba(255, 255, 255, 0.1)',
    lighter: 'rgba(255, 255, 255, 0.05)',
  },
} as const

export const SPACING = {
  xs: '0.5rem',
  sm: '1rem',
  md: '1.5rem',
  lg: '2rem',
  xl: '3rem',
  '2xl': '4rem',
  '3xl': '6rem',
  '4xl': '8rem',
} as const

export const FONT_SIZES = {
  xs: '0.75rem',
  sm: '0.875rem',
  base: '1rem',
  lg: '1.125rem',
  xl: '1.25rem',
  '2xl': '1.5rem',
  '3xl': '1.875rem',
  '4xl': '2.25rem',
  '5xl': '3rem',
  '6xl': '3.75rem',
} as const

export const TRANSITIONS = {
  fast: '150ms cubic-bezier(0.4, 0, 0.2, 1)',
  base: '300ms cubic-bezier(0.4, 0, 0.2, 1)',
  slow: '500ms cubic-bezier(0.4, 0, 0.2, 1)',
} as const

export const BREAKPOINTS = {
  xs: '375px',
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
} as const

export const GLASS_EFFECT = {
  base: 'backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl shadow-xl shadow-black/20',
  light: 'backdrop-blur-md bg-white/5 border border-white/10',
  strong: 'backdrop-blur-2xl bg-white/20 border border-white/30',
} as const

export const Z_INDEX = {
  hide: -1,
  base: 0,
  dropdown: 1000,
  sticky: 1100,
  fixed: 1200,
  'modal-backdrop': 1300,
  modal: 1400,
  popover: 1500,
  notification: 1600,
} as const

export const ANIMATION_DURATION = {
  instant: 0,
  fast: 150,
  base: 300,
  slow: 500,
  slower: 700,
  slowest: 1000,
} as const

export const SITE_CONFIG = {
  name: 'Sahil Verma',
  title: 'Software Engineer | Enterprise Solutions',
  description:
    '7+ years building enterprise web applications for Fortune 500 companies across Financial, Audit, and Blockchain domains.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://sahilverma.dev',
  email: 'sahil@example.com',
  phone: '+44-7436-298163',
  location: 'London, UK',
  social: {
    linkedin: 'https://linkedin.com/in/sahilverma',
    github: 'https://github.com/sahilverma',
    twitter: 'https://twitter.com/sahilverma',
  },
} as const

export const NAVIGATION_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
] as const
