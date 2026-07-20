import { test, expect } from '@playwright/test';

test('Homepage works on mobile', async ({ page }) => {

  await page.setViewportSize({
    width:390,
    height:844
  });

  await page.goto('http://localhost:5173');

  await expect(page.locator('body')).toBeVisible();

});