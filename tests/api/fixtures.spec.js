const { test, expect } = require('../../src/fixtures/test');

test('isolated cart fixture creates a cart and cleans it up through the API', async ({
  isolatedCart
}) => {
  expect(isolatedCart.id).toBeTruthy();
  expect(isolatedCart.productId).toBeTruthy();
});
