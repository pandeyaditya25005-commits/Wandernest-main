import { test, expect } from '@playwright/test';

test('Contact page loads', async ({ page }) => {

  await page.goto('http://localhost:5173/contact');

  await expect(page).toHaveURL(/contact/);

});