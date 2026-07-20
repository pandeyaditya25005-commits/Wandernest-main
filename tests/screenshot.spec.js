import { test } from '@playwright/test';

test('Homepage screenshot', async ({ page }) => {

  await page.goto('http://localhost:5173');

  await page.screenshot({
    path:'homepage.png',
    fullPage:true
  });

});