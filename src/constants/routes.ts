/**
 * Application route constants
 * Centralized route definitions to avoid magic strings
 */
export const ROUTES = {
  HOME: '/',
  STUDY: '/study',
  STUDY_CATEGORY: (category: string) => `/study/${category}`,
  REDO: '/redo',
  QUIZ: '/quiz',
  QUIZ_PLAY: (category: string, type: string) => `/quiz/${category}/${type}`,
  STATS: '/stats',
} as const;
