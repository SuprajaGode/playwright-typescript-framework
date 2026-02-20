import { test, expect } from '@playwright/test';
import { WikipediaPage } from '../pages/WikipediaPage';

test('search for Playwright on Wikipedia', async ({ page }) => {
  const wikiPage = new WikipediaPage(page);
  
  await wikiPage.goto();
  await wikiPage.search('Playwright');
  
  await expect(page).toHaveURL(/wiki\/Playwright/);
});

test('search for TypeScript on Wikipedia', async ({ page }) => {
  const wikiPage = new WikipediaPage(page);
  
  await wikiPage.goto();
  await wikiPage.search('TypeScript');
  
  await expect(page).toHaveURL(/wiki\/TypeScript/);
});