const { test, expect } = require('@playwright/test');
const { API_BASE_URL } = require('../../src/fixtures/test-data');

async function getFirstProduct(request) {
  const response = await request.get(`${API_BASE_URL}/products?page=1`);
  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body.data.length).toBeGreaterThan(0);
  return body.data[0];
}

test('@API-01 product catalog supports the second page', async ({ request }) => {
  const response = await request.get(`${API_BASE_URL}/products?page=2`);

  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body.current_page).toBe(2);
  expect(body.last_page).toBeGreaterThanOrEqual(2);
  expect(body.data.length).toBeGreaterThan(0);
});

test('@API-01 product catalog filters by a documented brand ID', async ({ request }) => {
  const product = await getFirstProduct(request);
  const response = await request.get(`${API_BASE_URL}/products`, {
    params: { by_brand: product.brand.id }
  });

  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body.data.length).toBeGreaterThan(0);
  expect(body.data.every(item => item.brand.id === product.brand.id)).toBe(true);
});

test('@API-01 product catalog filters by a documented category ID', async ({ request }) => {
  const product = await getFirstProduct(request);
  const response = await request.get(`${API_BASE_URL}/products`, {
    params: { by_category: product.category.id }
  });

  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body.data.length).toBeGreaterThan(0);
  expect(body.data.every(item => item.category.id === product.category.id)).toBe(true);
});

test('@API-01 rental filter returns rental products', async ({ request }) => {
  const response = await request.get(`${API_BASE_URL}/products`, {
    params: { is_rental: 'true' }
  });

  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body.data.length).toBeGreaterThan(0);
  expect(body.data.every(product => product.is_rental)).toBe(true);
});

test('@API-02 product search returns matching products', async ({ request }) => {
  const response = await request.get(`${API_BASE_URL}/products/search`, {
    params: { q: 'hammer' }
  });

  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body.data.length).toBeGreaterThan(0);
  expect(
    body.data.every(product =>
      `${product.name} ${product.description}`.toLowerCase().includes('hammer')
    )
  ).toBe(true);
});

test('@API-03 unknown product IDs return not found', async ({ request }) => {
  const unknownId = '00000000-0000-0000-0000-000000000000';
  const response = await request.get(`${API_BASE_URL}/products/${unknownId}`);

  expect(response.status()).toBe(404);
  expect(await response.json()).toHaveProperty('message');
});

test('@API-04 category detail returns its documented child list', async ({ request }) => {
  const categoriesResponse = await request.get(`${API_BASE_URL}/categories`);
  expect(categoriesResponse.status()).toBe(200);
  const categories = await categoriesResponse.json();
  expect(categories.length).toBeGreaterThan(0);

  const category = categories[0];
  const response = await request.get(
    `${API_BASE_URL}/categories/tree/${category.id}`
  );

  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body.id).toBe(category.id);
  expect(typeof body.name).toBe('string');
  expect(Array.isArray(body.sub_categories)).toBe(true);
});

test('@API-04 category collection contains required fields', async ({ request }) => {
  const response = await request.get(`${API_BASE_URL}/categories`);

  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body.length).toBeGreaterThan(0);
  for (const category of body) {
    expect(typeof category.id).toBe('string');
    expect(typeof category.name).toBe('string');
    expect(typeof category.slug).toBe('string');
  }
});

test('@API-05 brand collection contains required fields', async ({ request }) => {
  const response = await request.get(`${API_BASE_URL}/brands`);

  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body.length).toBeGreaterThan(0);
  for (const brand of body) {
    expect(typeof brand.id).toBe('string');
    expect(typeof brand.name).toBe('string');
    expect(typeof brand.slug).toBe('string');
  }
});

test('@API-05 selected brand detail matches the collection', async ({ request }) => {
  const brandsResponse = await request.get(`${API_BASE_URL}/brands`);
  expect(brandsResponse.status()).toBe(200);
  const brands = await brandsResponse.json();
  expect(brands.length).toBeGreaterThan(0);

  const brand = brands[0];
  const response = await request.get(`${API_BASE_URL}/brands/${brand.id}`);

  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body.id).toBe(brand.id);
  expect(body.name).toBe(brand.name);
});

test('@API-02 category search returns matching category names', async ({ request }) => {
  const response = await request.get(`${API_BASE_URL}/categories/search`, {
    params: { q: 'hammer' }
  });

  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body.length).toBeGreaterThan(0);
  expect(
    body.every(category => category.name.toLowerCase().includes('hammer'))
  ).toBe(true);
});

test('@API-02 brand search returns matching brand names', async ({ request }) => {
  const response = await request.get(`${API_BASE_URL}/brands/search`, {
    params: { q: 'Forge' }
  });

  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body.length).toBeGreaterThan(0);
  expect(
    body.every(brand => brand.name.toLowerCase().includes('forge'))
  ).toBe(true);
});

test('@API-01 product specification names have the documented shape', async ({ request }) => {
  const response = await request.get(`${API_BASE_URL}/product-specs/names`);

  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body.length).toBeGreaterThan(0);
  for (const specification of body) {
    expect(typeof specification.name).toBe('string');
    expect(Array.isArray(specification.values)).toBe(true);
    expect(
      specification.unit === null || typeof specification.unit === 'string'
    ).toBe(true);
  }
});
