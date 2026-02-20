import { test, expect } from '@playwright/test';

test('practice all assertions', async ({ page }) => {
  await page.goto('https://www.selenium.dev/selenium/web/web-form.html');
  
  // 1. Check page title
  await expect(page).toHaveTitle('Web form');
  
  // 2. Check URL contains text
  await expect(page).toHaveURL(/web-form/);
  
  // 3. Check element is visible
  await expect(page.getByText('Text input')).toBeVisible();
  
  // 4. Check element contains specific text
  await expect(page.getByRole('heading')).toContainText('Web form');
  
  // 5. Check readonly input already HAS a value
  await expect(page.getByLabel('Readonly input')).toHaveValue('Readonly input');
  
  // 6. Check element is disabled
  await expect(page.getByLabel('Disabled input')).toBeDisabled();
  
  // 7. Check checkbox becomes checked
  await page.getByRole('checkbox', { name: 'Default checkbox' }).check();
  await expect(page.getByRole('checkbox', { name: 'Default checkbox' })).toBeChecked();
});