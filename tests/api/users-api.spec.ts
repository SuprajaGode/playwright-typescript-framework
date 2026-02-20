import { test, expect } from '@playwright/test';
import testData from '../../test-data/users.json';

test.describe('Users API Tests', () => {
  const BASE_URL = 'https://jsonplaceholder.typicode.com';

  test('GET - Fetch all users', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/users`);
    
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');
    
    const users = await response.json();
    expect(users.length).toBe(10);
    expect(users[0]).toHaveProperty('name');
    expect(users[0]).toHaveProperty('email');
  });

  test('GET - Fetch single user by ID', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/users/1`);
    
    expect(response.status()).toBe(200);
    
    const user = await response.json();
    expect(user.id).toBe(1);
    expect(typeof user.name).toBe('string');
    expect(typeof user.email).toBe('string');
  });

  test('POST - Create new user', async ({ request }) => {
    const newUser = testData.apiTestData.newUser;
    
    const response = await request.post(`${BASE_URL}/users`, {
      data: newUser
    });
    
    expect(response.status()).toBe(201);
    
    const createdUser = await response.json();
    expect(createdUser.name).toBe(newUser.name);
    expect(createdUser.email).toBe(newUser.email);
    expect(createdUser).toHaveProperty('id');
  });

  test('PUT - Update existing user', async ({ request }) => {
    const updatedData = {
      name: 'Updated Name',
      email: 'updated@test.com'
    };
    
    const response = await request.put(`${BASE_URL}/users/1`, {
      data: updatedData
    });
    
    expect(response.status()).toBe(200);
    
    const user = await response.json();
    expect(user.name).toBe(updatedData.name);
    expect(user.email).toBe(updatedData.email);
  });

  test('DELETE - Remove user', async ({ request }) => {
    const response = await request.delete(`${BASE_URL}/users/1`);
    expect(response.status()).toBe(200);
  });

  test('Validate user schema structure', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/users/1`);
    const user = await response.json();
    
    // Validate all expected fields
    expect(user).toHaveProperty('id');
    expect(user).toHaveProperty('name');
    expect(user).toHaveProperty('username');
    expect(user).toHaveProperty('email');
    expect(user).toHaveProperty('address');
    expect(user).toHaveProperty('phone');
    expect(user).toHaveProperty('website');
    expect(user).toHaveProperty('company');
    
    // Validate nested structure
    expect(user.address).toHaveProperty('street');
    expect(user.address).toHaveProperty('city');
    expect(user.company).toHaveProperty('name');
  });
});