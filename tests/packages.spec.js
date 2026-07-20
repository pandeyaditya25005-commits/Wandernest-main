import { test, expect } from '@playwright/test';

test('Packages page opens', async ({ page }) => {

  await page.goto('http://localhost:5173/packages');

  await expect(page).toHaveURL(/packages/);

});