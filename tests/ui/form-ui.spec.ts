import { test, expect } from '@playwright/test';
import { FormPage } from '../../pages/FormPage';
import testData from '../../test-data/users.json';

test.describe('Web Form UI Tests', () => {
  let formPage: FormPage;

  test.beforeEach(async ({ page }) => {
    formPage = new FormPage(page);
    await formPage.goto();
  });

  test('Verify form page loads correctly', async ({ page }) => {
    await expect(page).toHaveTitle('Web form');
    await formPage.verifyFormElementsVisible();
  });

  test('Fill and submit form successfully', async ({ page }) => {
    const { name, email, password } = testData.validUser;
    
    await formPage.fillBasicForm(name, password);
    await formPage.checkDefaultCheckbox();
    await formPage.selectDropdownOption('2');
    await formPage.submit();
    
    await expect(page).toHaveTitle('Web form - target page');
  });

  test('Complete form submission using helper method', async ({ page }) => {
    await formPage.completeFormSubmission(
      testData.validUser.name,
      testData.validUser.password,
      '3',
      true
    );
    
    await expect(page).toHaveTitle('Web form - target page');
  });

  test('Verify dropdown has correct options', async ({ page }) => {
    await formPage.selectDropdownByText('Two');
    await formPage.submit();
    
    await expect(page).toHaveTitle('Web form - target page');
  });

  test('Verify disabled input cannot be edited', async () => {
    await expect(formPage.disabledInput).toBeDisabled();
  });

  test('Verify readonly input has default value', async () => {
    await expect(formPage.readonlyInput).toHaveValue('Readonly input');
  });

  test('Verify checkboxes can be checked', async () => {
    await formPage.checkDefaultCheckbox();
    await expect(formPage.defaultCheckbox).toBeChecked();
  });
});