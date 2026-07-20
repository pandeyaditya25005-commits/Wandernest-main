import { test, expect } from '@playwright/test';

test('Unauthenticated users are redirected to auth', async ({ page }) => {
  await page.goto('/chat');

  await expect(page).toHaveURL(/auth/);
});