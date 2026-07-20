import { test, expect } from '@playwright/test';

const pages = [
  '/',
  '/about',
  '/contact',
  '/packages',
  '/destinations',
  '/hotels',
  '/auth',
  '/price-calculator',
  
];

for (const route of pages) {
  test(`Open ${route}`, async ({ page }) => {
    await page.goto(`http://localhost:5173${route}`);

    await page.waitForLoadState('networkidle');

    await expect(page).toHaveURL(new RegExp(route === '/' ? '/$' : route));
  });
}