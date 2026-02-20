import { test, expect, Page } from '@playwright/test';

test('google has correct title', async ({ page }: { page: Page }) => {
  await page.goto('https://google.com');
  await expect(page).toHaveTitle(/Google/);
});

test('search on wikipedia', async ({ page }: { page: Page }) => {
  await page.goto('https://wikipedia.org');
  await page.getByRole('searchbox').fill('Playwright');
  await page.getByRole('button', { name: 'Search' }).click();
  await expect(page).toHaveURL(/wiki\/Playwright/);
});