import type { Project } from '@/lib/data';

/** Card colours shared by the home page and the skills page. */
export const LIME = '#d4ef6d';
export const SALMON = '#ffa59c';
export const GOLD = '#eaba2b';
export const VIOLET = '#7772ff';
export const CORAL = '#e8622c';

/**
 * Base colour of each project's cover scene, so the artwork runs into the card around it.
 * `accent` is the same hue, light enough for lines and dots on the dark page.
 */
export const COVER_COLORS: Record<Project['backdrop'], { base: string; ink: string; accent: string }> = {
  network: { base: CORAL, ink: '#0f0f1c', accent: CORAL },
  board: { base: '#c8ee44', ink: '#0f0f1c', accent: '#c8ee44' },
  tropical: { base: '#0f6b43', ink: '#ffffff', accent: '#4fc487' },
  interview: { base: '#4636e3', ink: '#ffffff', accent: '#8f84ff' },
  chat: { base: '#ffc53d', ink: '#0f0f1c', accent: '#ffc53d' },
  road: { base: '#8a9a5b', ink: '#0f0f1c', accent: '#b3c57f' },
  studio: { base: '#f3eee7', ink: '#0f0f1c', accent: '#f3eee7' },
};
