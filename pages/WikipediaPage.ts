import { Page } from '@playwright/test';

export class WikipediaPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto('https://wikipedia.org');
  }

  async search(searchTerm: string) {
    await this.page.getByRole('searchbox').fill(searchTerm);
    await this.page.getByRole('button', { name: 'Search' }).click();
  }
}