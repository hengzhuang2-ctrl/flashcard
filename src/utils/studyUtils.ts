/**
 * Calculates the progress percentage for a study session
 * @param currentIndex - Current card index (0-based)
 * @param totalCards - Total number of cards
 * @returns Progress percentage (0-100)
 */
export function calculateProgress(currentIndex: number, totalCards: number): number {
  if (totalCards === 0) return 0;
  return ((currentIndex + 1) / totalCards) * 100;
}

/**
 * Formats the plural form of a word based on count
 * @param count - The count to check
 * @param singular - Singular form of the word
 * @param plural - Plural form of the word (optional, defaults to singular + 's')
 * @returns The appropriate form
 */
export function pluralize(count: number, singular: string, plural?: string): string {
  return count === 1 ? singular : plural || `${singular}s`;
}
