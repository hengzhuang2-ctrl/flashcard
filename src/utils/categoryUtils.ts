import { Category } from '../data/flashcards';

/**
 * Capitalizes the first letter of a category name for display
 * @param category - The category string to capitalize
 * @returns Capitalized category name
 */
export function getCategoryDisplayName(category: Category | string): string {
  return category.charAt(0).toUpperCase() + category.slice(1);
}

/**
 * Validates if a string is a valid category
 * @param category - The string to validate
 * @returns True if the category is valid
 */
export function isValidCategory(category: string): category is Category {
  return ['animals', 'food', 'verbs'].includes(category);
}
