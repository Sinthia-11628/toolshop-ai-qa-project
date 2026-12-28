const { test, expect } = require('../../src/fixtures/test');

test('@API @FR-CART-01 @FR-CART-04 cart retrieve returns the item created by the isolated fixture', async ({
  apiClient,
  isolatedCart
}) => {
  const response = await apiClient.get(`/carts/${isolatedCart.id}`);

  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body.id).toBe(isolatedCart.id);
  expect(body.cart_items).toHaveLength(1);
  expect(body.cart_items[0].product_id).toBe(isolatedCart.productId);
  expect(body.cart_items[0].quantity).toBe(1);
});

test('@API @FR-CART-06 cart quantity update changes the isolated cart item quantity', async ({
  apiClient,
  isolatedCart
}) => {
  const updateResponse = await apiClient.put(
    `/carts/${isolatedCart.id}/product/quantity`,
    { product_id: isolatedCart.productId, quantity: 2 }
  );
  expect(updateResponse.status()).toBe(200);

  const response = await apiClient.get(`/carts/${isolatedCart.id}`);
  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body.cart_items).toHaveLength(1);
  expect(body.cart_items[0].quantity).toBe(2);
});

test('@API @FR-CART-07 cart product removal empties only the isolated cart', async ({
  apiClient,
  isolatedCart
}) => {
  const deleteResponse = await apiClient.delete(
    `/carts/${isolatedCart.id}/product/${isolatedCart.productId}`
  );
  expect(deleteResponse.status()).toBe(204);

  const response = await apiClient.get(`/carts/${isolatedCart.id}`);
  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body.cart_items).toEqual([]);
});

test('@API unknown cart IDs return not found', async ({ apiClient }) => {
  const response = await apiClient.get(
    '/carts/00000000-0000-0000-0000-000000000000'
  );

  expect(response.status()).toBe(404);
});

test('@API @FR-CART-01 separate carts keep their contents isolated', async ({ apiClient }) => {
  const cartIds = [];

  try {
    for (let index = 0; index < 2; index += 1) {
      const createResponse = await apiClient.post('/carts');
      expect(createResponse.status()).toBe(201);
      const cart = await createResponse.json();
      expect(typeof cart.id).toBe('string');
      cartIds.push(cart.id);
    }

    expect(cartIds[0]).not.toBe(cartIds[1]);

    const productsResponse = await apiClient.get('/products?page=1');
    expect(productsResponse.status()).toBe(200);
    const catalog = await productsResponse.json();
    const product = catalog.data.find(item => item && item.in_stock);
    expect(product).toBeTruthy();

    const addResponse = await apiClient.post(`/carts/${cartIds[0]}`, {
      product_id: product.id,
      quantity: 1
    });
    expect(addResponse.status()).toBe(200);

    const populatedResponse = await apiClient.get(`/carts/${cartIds[0]}`);
    const emptyResponse = await apiClient.get(`/carts/${cartIds[1]}`);
    expect(populatedResponse.status()).toBe(200);
    expect(emptyResponse.status()).toBe(200);

    const populatedCart = await populatedResponse.json();
    const emptyCart = await emptyResponse.json();
    expect(populatedCart.cart_items).toHaveLength(1);
    expect(populatedCart.cart_items[0].product_id).toBe(product.id);
    expect(emptyCart.cart_items).toEqual([]);
  } finally {
    for (const cartId of cartIds) {
      const cleanupResponse = await apiClient.delete(`/carts/${cartId}`);
      expect(cleanupResponse.status()).toBe(204);
    }
  }
});
