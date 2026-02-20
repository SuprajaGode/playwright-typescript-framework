import { test, expect } from '@playwright/test';

// Function to reverse a string
function reverseString(str: string): string {
  return str.split('').reverse().join('');
}

test('Reverse string using built-in methods', async () => {
  const input = "Playwright";
  const result = reverseString(input);

  console.log("Original String:", input);
  console.log("Reversed String:", result);

  expect(result).toBe("thgirwyalP");
});
