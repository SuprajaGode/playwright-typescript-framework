import { test, expect } from '@playwright/test';

test('fill and submit a form', async ({ page }) => {
  await page.goto('https://www.selenium.dev/selenium/web/web-form.html');
  
  // Type into the text field
  await page.getByRole('textbox', { name: 'Text input' }).fill('Supraja');
  await page.getByLabel('Password', {name: 'Password'}).fill('qwerty');
  await page.getByPlaceholder('Type here').fill('Hello Playwright!');
  await expect(page.getByText('Web form')).toBeVisible();
  // Click submit button
  await page.getByRole('button', { name: 'Submit' }).click();
  
  // Check the result page loaded
  await expect(page).toHaveTitle('Web form - target page');
});