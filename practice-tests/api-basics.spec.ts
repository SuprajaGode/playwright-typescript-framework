import { test, expect } from '@playwright/test';

test('GET - fetch all users', async ({ request }) => {
  // Make a GET request
  const response = await request.get('https://jsonplaceholder.typicode.com/users');
  
  // Check status code
  expect(response.status()).toBe(200);
  
  // Get the JSON response
  const users = await response.json();
  
  // Validate the response
  expect(users.length).toBe(10);
  expect(users[0]).toHaveProperty('name');
  expect(users[0]).toHaveProperty('email');
  
  console.log('First user:', users[0].name);
});
test('GET - fetch single user', async ({ request }) => {
  const response = await request.get('https://jsonplaceholder.typicode.com/users/1');
  
  expect(response.status()).toBe(200);
  
  const user = await response.json();
  expect(user.id).toBe(1);
  expect(user.name).toBe('Leanne Graham');
  
  console.log('User email:', user.email);
});

test('POST - create new user', async ({ request }) => {
  const newUser = {
    name: 'Supraja Gode',
    email: 'supraja@test.com',
    username: 'supraja.qa'
  };
  
  const response = await request.post('https://jsonplaceholder.typicode.com/users', {
    data: newUser
  });
  
  expect(response.status()).toBe(201); // 201 = Created
  
  const createdUser = await response.json();
  expect(createdUser.name).toBe('Supraja Gode');
  expect(createdUser).toHaveProperty('id'); // API assigns an ID
  
  console.log('Created user ID:', createdUser.id);
});

test('PUT - update user', async ({ request }) => {
  const updatedData = {
    name: 'Supraja Updated',
    email: 'supraja.updated@test.com'
  };
  
  const response = await request.put('https://jsonplaceholder.typicode.com/users/1', {
    data: updatedData
  });
  
  expect(response.status()).toBe(200);
  
  const user = await response.json();
  expect(user.name).toBe('Supraja Updated');
});

test('DELETE - remove user', async ({ request }) => {
  const response = await request.delete('https://jsonplaceholder.typicode.com/users/1');
  
  expect(response.status()).toBe(200);
  
  console.log('User deleted successfully!');
});
test('API with headers and authentication', async ({ request }) => {
  const response = await request.get('https://jsonplaceholder.typicode.com/posts/1', {
    headers: {
      'Authorization': 'Bearer fake-token-12345',
      'Content-Type': 'application/json',
      'Custom-Header': 'test-value'
    }
  });
  
  expect(response.status()).toBe(200);
  
  // Check response headers
  const contentType = response.headers()['content-type'];
  expect(contentType).toContain('application/json');
  
  console.log('Response headers:', response.headers());
});
test('validate response schema', async ({ request }) => {
  const response = await request.get('https://jsonplaceholder.typicode.com/users/1');
  
  expect(response.status()).toBe(200);
  
  const user = await response.json();
  
  // Validate all expected fields exist
  expect(user).toHaveProperty('id');
  expect(user).toHaveProperty('name');
  expect(user).toHaveProperty('username');
  expect(user).toHaveProperty('email');
  expect(user).toHaveProperty('address');
  expect(user).toHaveProperty('phone');
  expect(user).toHaveProperty('website');
  expect(user).toHaveProperty('company');
  
  // Validate data types
  expect(typeof user.id).toBe('number');
  expect(typeof user.name).toBe('string');
  expect(typeof user.email).toBe('string');
  
  // Validate nested objects
  expect(user.address).toHaveProperty('street');
  expect(user.address).toHaveProperty('city');
  expect(user.company).toHaveProperty('name');
  
  console.log('Schema validation passed!');
});