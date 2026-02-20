import { test, expect} from '@playwright/test';
test('Google has correct title', async ({ page }) => {
    await page.goto('https://www.google.com/');
    await expect(page).toHaveTitle(/Google/);
});
test('search on wikipedia', async ({page})=> {
    await page.goto('https://wikipedia.org');
    await page.getByRole('searchbox').fill('Playwright');
    await page.getByRole('button', {name: 'Search'}).click();
    await expect(page).toHaveURL(/wiki\/Playwright/);
}
);