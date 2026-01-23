import { test, expect } from '@playwright/test';

test.describe('Flashcard Study Mode', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to study page for animals category
    await page.goto('/study/animals');
  });

  test('should display flashcard with Spanish word initially', async ({ page }) => {
    // Check that Spanish word is visible
    await expect(page.getByText('Spanish')).toBeVisible();
    
    // Check that a Spanish word is displayed (should be one of the animals)
    const spanishWords = ['el gato', 'el perro', 'el pájaro', 'el caballo', 'el pez'];
    const spanishText = await page.locator('.card-word').textContent();
    expect(spanishWords).toContain(spanishText);
    
    // Check for hint text
    await expect(page.getByText('Click to flip')).toBeVisible();
  });

  test('should flip card to show English translation on click', async ({ page }) => {
    // Initially should show Spanish
    await expect(page.getByText('Spanish')).toBeVisible();
    
    // Click the flashcard to flip
    await page.locator('.flashcard').click();
    
    // Should now show English
    await expect(page.getByText('English')).toBeVisible();
    
    // Should show an English translation
    const englishWords = ['the cat', 'the dog', 'the bird', 'the horse', 'the fish'];
    const englishText = await page.locator('.card-word').textContent();
    expect(englishWords).toContain(englishText);
  });

  test('should show Right and Wrong buttons after flipping', async ({ page }) => {
    // Initially buttons should not be visible
    await expect(page.getByRole('button', { name: /I got it right/ })).not.toBeVisible();
    await expect(page.getByRole('button', { name: /I got it wrong/ })).not.toBeVisible();
    
    // Flip the card
    await page.locator('.flashcard').click();
    
    // Buttons should now be visible
    await expect(page.getByRole('button', { name: /✅ I got it right/ })).toBeVisible();
    await expect(page.getByRole('button', { name: /❌ I got it wrong/ })).toBeVisible();
  });

  test('should navigate to next card when clicking Right button', async ({ page }) => {
    // Get initial card number
    const initialProgress = await page.getByText(/Card \d+ of \d+/).textContent();
    const initialCardNumber = parseInt(initialProgress!.match(/Card (\d+)/)![1]);
    
    // Flip and mark as correct
    await page.locator('.flashcard').click();
    await page.getByRole('button', { name: /✅ I got it right/ }).click();
    
    // Should show next card (if not last card)
    if (initialCardNumber < 5) {
      const newProgress = await page.getByText(/Card \d+ of \d+/).textContent();
      const newCardNumber = parseInt(newProgress!.match(/Card (\d+)/)![1]);
      expect(newCardNumber).toBe(initialCardNumber + 1);
      
      // Should show Spanish again (new card)
      await expect(page.getByText('Spanish')).toBeVisible();
    }
  });

  test('should navigate to next card when clicking Wrong button', async ({ page }) => {
    // Get initial card number
    const initialProgress = await page.getByText(/Card \d+ of \d+/).textContent();
    const initialCardNumber = parseInt(initialProgress!.match(/Card (\d+)/)![1]);
    
    // Flip and mark as wrong
    await page.locator('.flashcard').click();
    await page.getByRole('button', { name: /❌ I got it wrong/ }).click();
    
    // Should show next card (if not last card)
    if (initialCardNumber < 5) {
      const newProgress = await page.getByText(/Card \d+ of \d+/).textContent();
      const newCardNumber = parseInt(newProgress!.match(/Card (\d+)/)![1]);
      expect(newCardNumber).toBe(initialCardNumber + 1);
    }
  });

  test('should show progress bar that updates', async ({ page }) => {
    // Progress bar should be visible
    const progressBar = page.locator('.progress-bar');
    await expect(progressBar).toBeVisible();
    
    // Get initial width
    const initialWidth = await progressBar.evaluate((el) => {
      return parseFloat((el as HTMLElement).style.width);
    });
    
    // Move to next card
    await page.locator('.flashcard').click();
    await page.getByRole('button', { name: /✅ I got it right/ }).click();
    
    // Progress should have increased
    await page.waitForTimeout(100); // Wait for animation
    const newWidth = await progressBar.evaluate((el) => {
      return parseFloat((el as HTMLElement).style.width);
    });
    
    expect(newWidth).toBeGreaterThan(initialWidth);
  });

  test('should complete study session and show completion message', async ({ page }) => {
    // Go through all 5 cards
    for (let i = 0; i < 5; i++) {
      // Flip card
      await page.locator('.flashcard').click();
      
      // Mark as correct (or wrong, doesn't matter for this test)
      await page.getByRole('button', { name: /✅ I got it right/ }).click();
      
      // Wait a bit for the next card to load
      await page.waitForTimeout(200);
    }
    
    // Should show completion message
    await expect(page.getByText('Study Session Complete!')).toBeVisible();
    await expect(page.getByText(/You've reviewed all \d+ cards/)).toBeVisible();
  });

  test('should show back button and navigate to home', async ({ page }) => {
    await expect(page.getByRole('button', { name: /← Back/ })).toBeVisible();
    
    await page.getByRole('button', { name: /← Back/ }).click();
    
    await expect(page).toHaveURL('/');
  });

  test('should track wrong cards and display count in completion message', async ({ page }) => {
    let wrongCount = 0;
    
    // Go through all cards, marking some as wrong
    for (let i = 0; i < 5; i++) {
      await page.locator('.flashcard').click();
      
      // Mark every other card as wrong
      if (i % 2 === 0) {
        await page.getByRole('button', { name: /❌ I got it wrong/ }).click();
        wrongCount++;
      } else {
        await page.getByRole('button', { name: /✅ I got it right/ }).click();
      }
      
      await page.waitForTimeout(200);
    }
    
    // Should show wrong count in completion message
    if (wrongCount > 0) {
      await expect(page.getByText(`You got ${wrongCount} card${wrongCount !== 1 ? 's' : ''} wrong.`)).toBeVisible();
    }
  });
});
