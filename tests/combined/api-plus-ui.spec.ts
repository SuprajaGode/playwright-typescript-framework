import { test, expect } from '@playwright/test';
import { FormPage } from '../../pages/FormPage';
import { generateRandomEmail, generateRandomUsername } from '../../utils/test-helpers';

test.describe('Combined API + UI Tests', () => {
  const BASE_URL = 'https://jsonplaceholder.typicode.com';

  test('Create user via API, verify data structure', async ({ request, page }) => {
    // Step 1: Create user via API (fast setup)
    const newUser = {
      name: 'Supraja Gode',
      email: generateRandomEmail(),
      username: generateRandomUsername()
    };
    
    const response = await request.post(`${BASE_URL}/users`, {
      data: newUser
    });
    
    expect(response.status()).toBe(201);
    
    const createdUser = await response.json();
    expect(createdUser.name).toBe(newUser.name);
    expect(createdUser.email).toBe(newUser.email);
    expect(createdUser).toHaveProperty('id');
    
    console.log('✅ User created via API with ID:', createdUser.id);
  });

  test('API data setup, UI form submission, API cleanup', async ({ request, page }) => {
    const formPage = new FormPage(page);
    
    // Step 1: Verify API is responsive before UI test
    const healthCheck = await request.get(`${BASE_URL}/users/1`);
    expect(healthCheck.status()).toBe(200);
    console.log('✅ API health check passed');
    
    // Step 2: Perform UI test
    await formPage.goto();
    await formPage.completeFormSubmission('Test User', 'password123', '2', true);
    
    await expect(page).toHaveTitle('Web form - target page');
    console.log('✅ UI form submission successful');
    
    // Step 3: Could create a record via API for verification
    const testRecord = {
      title: 'Form submitted by ' + 'Test User',
      body: 'Automated test verification',
      userId: 1
    };
    
    const createResponse = await request.post(`${BASE_URL}/posts`, {
      data: testRecord
    });
    
    expect(createResponse.status()).toBe(201);
    const createdRecord = await createResponse.json();
    console.log('✅ Verification record created:', createdRecord.id);
  });

  test('Fetch users from API and display count', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/users`);
    const users = await response.json();
    
    expect(response.status()).toBe(200);
    expect(users.length).toBeGreaterThan(0);
    
    console.log(`📊 Total users in system: ${users.length}`);
    console.log(`📊 First user: ${users[0].name} (${users[0].email})`);
  });

  test('Multi-step workflow: API validation → UI interaction', async ({ request, page }) => {
    // Step 1: Get user data from API
    const response = await request.get(`${BASE_URL}/users/1`);
    const apiUser = await response.json();
    
    expect(response.status()).toBe(200);
    console.log('✅ Fetched user from API:', apiUser.name);
    
    // Step 2: Use that data in UI test
    const formPage = new FormPage(page);
    await formPage.goto();
    
    // Fill form with API data
    await formPage.fillBasicForm(apiUser.name, 'TestPassword123!');
    await formPage.selectDropdownOption('1');
    await formPage.submit();
    
    await expect(page).toHaveTitle('Web form - target page');
    console.log('✅ Form submitted with API user data');
  });
});