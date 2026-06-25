import { test, expect } from '@playwright/test';

// Using Sauce Demo - a public e-commerce test site
const BASE_URL = 'https://www.saucedemo.com';

test.describe('E-Commerce Product Flow', () => {
  test.beforeEach(async ({ page }) => {
    // Login before each test
    await page.goto(BASE_URL);
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    // Verify we're on the products page
    await expect(page.getByText('Products')).toBeVisible();
  });

  test('can view product details', async ({ page }) => {
    // Click on a product
    await page.getByText('Sauce Labs Backpack').click();

    // Verify product page elements
    await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();
    await expect(page.getByText('$29.99')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Add to cart' })).toBeVisible();
  });

  test('can add product to cart', async ({ page }) => {
    // Add first product to cart
    await page.getByRole('button', { name: 'Add to cart' }).first().click();

    // Verify cart badge shows 1
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
  });

  test('can complete checkout flow', async ({ page }) => {
    // Add product to cart
    await page.getByRole('button', { name: 'Add to cart' }).first().click();

    // Go to cart
    await page.locator('.shopping_cart_link').click();
    await expect(page.getByText('Your Cart')).toBeVisible();

    // Proceed to checkout
    await page.getByRole('button', { name: 'Checkout' }).click();

    // Fill checkout form
    await page.getByPlaceholder('First Name').fill('John');
    await page.getByPlaceholder('Last Name').fill('Doe');
    await page.getByPlaceholder('Zip/Postal Code').fill('12345');
    await page.getByRole('button', { name: 'Continue' }).click();

    // Verify checkout overview
    await expect(page.getByText('Checkout: Overview')).toBeVisible();

    // Complete purchase
    await page.getByRole('button', { name: 'Finish' }).click();

    // Verify success
    await expect(page.getByText('Thank you for your order!')).toBeVisible();
  });
});