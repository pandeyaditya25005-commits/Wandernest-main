import { test, expect } from '@playwright/test';

test('Navbar is visible', async ({ page }) => {
  await page.goto('http://localhost:5173');

  await expect(page.locator('nav')).toBeVisible();
});