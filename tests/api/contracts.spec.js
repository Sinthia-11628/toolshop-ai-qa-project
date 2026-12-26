
const { test, expect } = require('@playwright/test');

const API_BASE_URL =
  process.env.API_BASE_URL ||
  'https://api.practicesoftwaretesting.com';

async function getFirstProduct(request) {
  const response = await request.get(`${API_BASE_URL}/products?page=1`);

  expect(response.status()).toBe(200);

  const body = await response.json();

  expect(Array.isArray(body.data)).toBeTruthy();
  expect(body.data.length).toBeGreaterThan(0);

  return body.data[0];
}

test.describe('Toolshop API contract tests', () => {

  // Existing tests

  test('GET /brands returns 200 and an array', async ({ request }) => {
    const response = await request.get(`${API_BASE_URL}/brands`);

    expect(response.status()).toBe(200);
    expect(Array.isArray(await response.json())).toBeTruthy();
  });

  test('GET /categories returns 200 and an array', async ({ request }) => {
    const response = await request.get(`${API_BASE_URL}/categories`);

    expect(response.status()).toBe(200);
    expect(Array.isArray(await response.json())).toBeTruthy();
  });

  test('GET /categories/tree returns 200 and an array', async ({ request }) => {
    const response = await request.get(`${API_BASE_URL}/categories/tree`);

    expect(response.status()).toBe(200);
    expect(Array.isArray(await response.json())).toBeTruthy();
  });

  test('GET /brands/search returns 200 and an array', async ({ request }) => {
    const response = await request.get(`${API_BASE_URL}/brands/search`, {
      params: { q: 'Forge' }
    });

    expect(response.status()).toBe(200);
    expect(Array.isArray(await response.json())).toBeTruthy();
  });

  // New product and category tests

  test('GET /products returns valid pagination metadata', async ({ request }) => {
    const response = await request.get(`${API_BASE_URL}/products?page=1`);

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body).toHaveProperty('current_page');
    expect(body).toHaveProperty('last_page');
    expect(body).toHaveProperty('total');
    expect(body).toHaveProperty('data');

    expect(typeof body.current_page).toBe('number');
    expect(typeof body.last_page).toBe('number');
    expect(typeof body.total).toBe('number');
    expect(Array.isArray(body.data)).toBeTruthy();
  });

  test('GET /products returns correctly structured product data', async ({ request }) => {
    const product = await getFirstProduct(request);

    expect(typeof product.id).toBe('string');
    expect(typeof product.name).toBe('string');
    expect(typeof product.description).toBe('string');
    expect(typeof product.price).toBe('number');
    expect(typeof product.in_stock).toBe('boolean');
    expect(typeof product.is_rental).toBe('boolean');
    expect(typeof product.is_eco_friendly).toBe('boolean');

    expect(product.category).toBeTruthy();
    expect(typeof product.category.name).toBe('string');

    expect(product.brand).toBeTruthy();
    expect(typeof product.brand.name).toBe('string');
  });

  test('GET /products/search returns paginated search results', async ({ request }) => {
    const response = await request.get(`${API_BASE_URL}/products/search`, {
      params: { q: 'hammer' }
    });

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(Array.isArray(body.data)).toBeTruthy();
    expect(typeof body.current_page).toBe('number');
    expect(typeof body.total).toBe('number');

    if (body.data.length > 0) {
      expect(typeof body.data[0].id).toBe('string');
      expect(typeof body.data[0].name).toBe('string');
      expect(typeof body.data[0].price).toBe('number');
    }
  });

  test('GET /products/{productId} returns the selected product', async ({ request }) => {
    const product = await getFirstProduct(request);

    const response = await request.get(
      `${API_BASE_URL}/products/${product.id}`
    );

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.id).toBe(product.id);
    expect(typeof body.name).toBe('string');
    expect(typeof body.price).toBe('number');
  });

  test('GET /products/{productId}/related returns an array', async ({ request }) => {
    const product = await getFirstProduct(request);

    const response = await request.get(
      `${API_BASE_URL}/products/${product.id}/related`
    );

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(Array.isArray(body)).toBeTruthy();

    for (const item of body) {
      expect(typeof item.id).toBe('string');
      expect(typeof item.name).toBe('string');
      expect(typeof item.price).toBe('number');
    }
  });

  test('GET /products/{productId}/specs returns valid specifications', async ({ request }) => {
    const product = await getFirstProduct(request);

    const response = await request.get(
      `${API_BASE_URL}/products/${product.id}/specs`
    );

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(Array.isArray(body)).toBeTruthy();

    for (const spec of body) {
      expect(typeof spec.id).toBe('string');
      expect(spec.product_id).toBe(product.id);
      expect(typeof spec.spec_name).toBe('string');
      expect(typeof spec.spec_value).toBe('string');

      expect(
        spec.spec_unit === null || typeof spec.spec_unit === 'string'
      ).toBeTruthy();
    }
  });

  test('GET /categories/search returns category search results', async ({ request }) => {
    const response = await request.get(`${API_BASE_URL}/categories/search`, {
      params: { q: 'hammer' }
    });

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(Array.isArray(body)).toBeTruthy();

    for (const category of body) {
      expect(typeof category.id).toBe('string');
      expect(typeof category.name).toBe('string');
      expect(typeof category.slug).toBe('string');
    }
  });

});
