import { test, expect } from '@playwright/test';

// This runs BEFORE every test automatically
test.beforeEach(async ({ page }) => {
  await page.goto('https://www.selenium.dev/selenium/web/web-form.html');
  console.log('--- Setting up: opened the form page ---');
});

// This runs AFTER every test automatically
test.afterEach(async ({ page }) => {
  console.log('--- Cleaning up after test ---');
});

test('test 1 - check title', async ({ page }) => {
  await expect(page).toHaveTitle('Web form');
});

test('test 2 - check heading', async ({ page }) => {
  await expect(page.getByRole('heading')).toContainText('Web form');
});

test('test 3 - fill form', async ({ page }) => {
  await page.getByRole('textbox', { name: 'Text input' }).fill('Supraja');
  await expect(page.getByRole('textbox', { name: 'Text input' })).toHaveValue('Supraja');
});
