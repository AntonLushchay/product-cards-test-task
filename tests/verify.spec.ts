import { test, expect } from '@playwright/test';

test('Product SPA E2E Flow', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('http://localhost:5173/products');

  // 1. Create Product
  await page.getByRole('link', { name: /create/i }).click();
  await page.waitForURL('**/create-product');
  await page.getByLabel('Product Title').fill('UniqueProduct123');
  await page.getByLabel('Price').fill('10');
  await page.getByLabel('Category').click();
  await page.getByRole('option', { name: 'Electronics' }).click();
  await page.getByLabel('Description').fill('Original description.');
  await page.getByLabel('Image URL').fill('https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg');
  await page.getByRole('button', { name: /create product/i }).click();

  await page.waitForURL('**/products');

  // Search
  await page.getByLabel('Search products').fill('UniqueProduct123');
  await expect(page.getByText('UniqueProduct123')).toBeVisible();

  // 2. Delete
  const card = page.locator('.MuiCard-root', { hasText: 'UniqueProduct123' }).first();
  await card.locator('button:has(svg[data-testid="DeleteIcon"])').click();

  // Verify it's gone
  await expect(page.getByText('UniqueProduct123')).not.toBeVisible({ timeout: 5000 });

  console.log('Test completed successfully');
});
