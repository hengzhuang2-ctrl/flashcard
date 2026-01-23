import { test, expect } from '@playwright/test';

test.describe('Category Selection Page', () => {
  test('should display all three categories for Study Mode', async ({ page }) => {
    await page.goto('/study');

    // Check for page title
    await expect(page.getByText('Study Mode')).toBeVisible();
    await expect(page.getByText('Select a category to begin:')).toBeVisible();

    // Check for all three categories
    await expect(page.getByRole('button', { name: 'Animals' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Food' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Verbs' })).toBeVisible();
  });

  test('should navigate to study page when selecting Animals category', async ({ page }) => {
    await page.goto('/study');
    
    await page.getByRole('button', { name: 'Animals' }).click();
    
    // Should navigate to study page for animals
    await expect(page).toHaveURL('/study/animals');
    // Should show progress info
    await expect(page.getByText(/Card \d+ of \d+/)).toBeVisible();
  });

  test('should navigate to study page when selecting Food category', async ({ page }) => {
    await page.goto('/study');
    
    await page.getByRole('button', { name: 'Food' }).click();
    
    // Should navigate to study page for food
    await expect(page).toHaveURL('/study/food');
    await expect(page.getByText(/Card \d+ of \d+/)).toBeVisible();
  });

  test('should navigate to study page when selecting Verbs category', async ({ page }) => {
    await page.goto('/study');
    
    await page.getByRole('button', { name: 'Verbs' }).click();
    
    // Should navigate to study page for verbs
    await expect(page).toHaveURL('/study/verbs');
    await expect(page.getByText(/Card \d+ of \d+/)).toBeVisible();
  });

  test('should have back button that navigates to home', async ({ page }) => {
    await page.goto('/study');
    
    await page.getByRole('button', { name: /Back to Home/ }).click();
    
    // Should navigate back to home
    await expect(page).toHaveURL('/');
  });

  test('should display Quiz Mode when coming from quiz route', async ({ page }) => {
    await page.goto('/quiz');

    await expect(page.getByText('Quiz Mode')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Animals' })).toBeVisible();
  });
});
