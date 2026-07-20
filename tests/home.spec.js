import { test, expect } from '@playwright/test';

test('Home page loads', async ({ page }) => {

  await page.goto('/');

 await expect(page).toHaveURL('/');

  await expect(page.locator('body')).toBeVisible();

});