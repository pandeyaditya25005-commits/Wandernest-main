import { test, expect } from '@playwright/test';

test('Auth page opens', async ({ page }) => {

  await page.goto('http://localhost:5173/auth');

  await expect(page).toHaveURL(/auth/);

});