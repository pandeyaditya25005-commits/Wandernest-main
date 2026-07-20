import { test, expect } from '@playwright/test';

test('Hotels page opens', async ({ page }) => {

  await page.goto('http://localhost:5173/hotels');

  await expect(page).toHaveURL(/hotels/);

});