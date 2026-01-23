import { test, expect } from '@playwright/test';

test.describe('Study Mode - All Categories', () => {
  const categories = [
    { name: 'Animals', url: 'animals', cardCount: 5 },
    { name: 'Food', url: 'food', cardCount: 5 },
    { name: 'Verbs', url: 'verbs', cardCount: 5 },
  ];

  for (const category of categories) {
    test(`should complete study session for ${category.name} category`, async ({ page }) => {
      await page.goto(`/study/${category.url}`);
      
      // Verify we're on the correct category page
      await expect(page.getByText(/Card \d+ of \d+/)).toBeVisible();
      
      // Verify progress shows correct total
      const progressText = await page.getByText(/Card \d+ of \d+/).textContent();
      const totalCards = parseInt(progressText!.match(/of (\d+)/)![1]);
      expect(totalCards).toBe(category.cardCount);
      
      // Complete the study session
      for (let i = 0; i < category.cardCount; i++) {
        // Flip card
        await page.locator('.flashcard').click();
        
        // Mark as correct
        await page.getByRole('button', { name: /✅ I got it right/ }).click();
        
        // Wait for next card or completion
        await page.waitForTimeout(200);
      }
      
      // Should show completion message
      await expect(page.getByText('Study Session Complete!')).toBeVisible();
      await expect(page.getByText(`You've reviewed all ${category.cardCount} cards`)).toBeVisible();
    });
  }
});
