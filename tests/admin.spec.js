import { test, expect } from '@playwright/test';

test('Admin login page opens', async ({ page }) => {

  await page.goto('http://localhost:5173/admin/login');

  await expect(page).toHaveURL(/admin\/login/);

});