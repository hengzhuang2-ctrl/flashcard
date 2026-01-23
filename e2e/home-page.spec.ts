import { test, expect } from '@playwright/test';

test.describe('Home Page', () => {
  test('should display welcome message and navigation buttons', async ({ page }) => {
    await page.goto('/');

    // Check for welcome message
    await expect(page.getByText('Welcome! Choose a mode to start learning Spanish vocabulary.')).toBeVisible();

    // Check for navigation buttons
    await expect(page.getByRole('link', { name: 'Study Mode' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Quiz Mode' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Stats Page' })).toBeVisible();
  });

  test('should navigate to Study Mode category selection', async ({ page }) => {
    await page.goto('/');
    
    await page.getByRole('link', { name: 'Study Mode' }).click();
    
    // Should be on category selection page for study mode
    await expect(page).toHaveURL('/study');
    await expect(page.getByText('Study Mode')).toBeVisible();
  });

  test('should navigate to Quiz Mode category selection', async ({ page }) => {
    await page.goto('/');
    
    await page.getByRole('link', { name: 'Quiz Mode' }).click();
    
    // Should be on category selection page for quiz mode
    await expect(page).toHaveURL('/quiz');
    await expect(page.getByText('Quiz Mode')).toBeVisible();
  });

  test('should navigate to Stats Page', async ({ page }) => {
    await page.goto('/');
    
    await page.getByRole('link', { name: 'Stats Page' }).click();
    
    // Should be on stats page
    await expect(page).toHaveURL('/stats');
    await expect(page.getByText('Statistics')).toBeVisible();
  });
});
