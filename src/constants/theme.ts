import type { ThemeMode } from '../types/portfolio'

export const THEME_STORAGE_KEY = 'mf-portfolio-theme'

export const THEME_META_COLORS: Record<ThemeMode, string> = {
  dark: '#070B12',
  light: '#F7F9FC',
}

export const COPY_FEEDBACK_MS = 2400
