import { test, expect } from '@playwright/test';

test('Create user via API, verify response', async ({ request }) => {
  // Step 1: Create a user via API (fast!)
  const newUser = {
    name: 'Supraja Test User',
    email: 'supraja.test@example.com',
    username: 'supraja_qa'
  };
  
  const apiResponse = await request.post('https://jsonplaceholder.typicode.com/users', {
    data: newUser
  });
  
  expect(apiResponse.status()).toBe(201);
  const createdUser = await apiResponse.json();
  
  // Verify the response contains our data
  expect(createdUser.name).toBe(newUser.name);
  expect(createdUser.email).toBe(newUser.email);
  expect(createdUser.username).toBe(newUser.username);
  expect(createdUser).toHaveProperty('id'); // API assigns an ID
  
  console.log('✅ User created via API with ID:', createdUser.id);
  console.log('✅ User data validated in response!');
});

test('Real-world pattern: Setup via API, test via UI', async ({ request, page }) => {
  // This is how you'd do it in a real project:
  
  // 1. Create test data via API (takes 0.5 seconds)
  const testData = {
    title: 'Test Post from Playwright',
    body: 'This is automated test data',
    userId: 1
  };
  
  const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
    data: testData
  });
  
  const createdPost = await response.json();
  console.log('✅ Test data created via API:', createdPost.id);
  
  // 2. Now go to UI and verify it's there (would be real URL in production)
  await page.goto('https://jsonplaceholder.typicode.com/posts/' + createdPost.id);
  
  // 3. Verify the page loaded
  await expect(page).toHaveURL(/posts/);
  
  console.log('✅ UI verification complete!');
  
  // 4. Cleanup - delete via API (optional)
  await request.delete(`https://jsonplaceholder.typicode.com/posts/${createdPost.id}`);
  console.log('✅ Test data cleaned up!');
});