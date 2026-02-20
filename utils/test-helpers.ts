import { Page } from '@playwright/test';

/**
 * Wait for a specific amount of time (use sparingly!)
 */
export async function wait(ms: number): Promise<void> {
  await new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Generate a random email for test data
 */
export function generateRandomEmail(): string {
  const timestamp = Date.now();
  return `test.user.${timestamp}@example.com`;
}

/**
 * Generate a random username
 */
export function generateRandomUsername(): string {
  const timestamp = Date.now();
  return `testuser_${timestamp}`;
}

/**
 * Take screenshot on failure (helper for debugging)
 */
export async function takeScreenshotOnFailure(page: Page, testName: string): Promise<void> {
  const timestamp = Date.now();
  await page.screenshot({ 
    path: `test-results/${testName}-${timestamp}.png`,
    fullPage: true 
  });
}