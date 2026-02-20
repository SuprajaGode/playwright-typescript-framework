import {test,expect} from '@playwright/test';
test ('checkboxes and dropdowns', async ({page}) => {
    await page.goto('https://www.selenium.dev/selenium/web/web-form.html');
    
    await page.waitForTimeout(1000);
    
    await page.getByRole('textbox', { name: 'Text input' }).fill('Supraja');
    await page.waitForTimeout(1000);
    
    await page.getByLabel('Password').fill('qwerty');
    await page.waitForTimeout(1000);
    
    await page.getByRole('checkbox', {name:'Default checkbox'}).check();
    await page.waitForTimeout(1000);
    
    await page.getByLabel('Dropdown (select)').selectOption('2');
    await page.waitForTimeout(1000);
    
    await page.getByRole('button', {name:'Submit'}).click();
    await page.waitForTimeout(1000);
    await expect(page).toHaveTitle('Web form - target page');
})          
    