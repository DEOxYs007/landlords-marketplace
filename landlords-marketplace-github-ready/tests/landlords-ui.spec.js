const { test, expect } = require('@playwright/test');
const path = require('path');

const root = path.resolve(__dirname, '..');
const localPage = (fileName) => 'file://' + path.join(root, fileName).replace(/\/g, '/');

test.describe('LandLords static frontend smoke tests', () => {
  test('homepage loads hero, navigation and main CTA buttons', async ({ page }) => {
    await page.goto(localPage('index.html'));

    await expect(page).toHaveTitle(/LandLords/);
    await expect(page.getByRole('heading', { name: /Buy & Sell Land Directly in Gujarat/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /Login/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /Sign Up/i })).toBeVisible();
    await expect(page.getByText(/One account/i)).toBeVisible();
  });

  test('login OTP demo flow displays feedback message', async ({ page }) => {
    await page.goto(localPage('login.html'));

    await page.getByPlaceholder(/Mobile number or email/i).fill('test@example.com');
    await page.getByRole('button', { name: /Send OTP/i }).click();
    await expect(page.getByText(/Demo OTP sent/i)).toBeVisible();

    await page.getByPlaceholder(/Enter 6 digit OTP/i).fill('123456');
    await page.getByRole('button', { name: /Verify OTP/i }).click();
    await expect(page.getByText(/Login system will connect to backend/i)).toBeVisible();
  });

  test('signup page shows owner/buyer account creation flow', async ({ page }) => {
    await page.goto(localPage('signup.html'));

    await expect(page.getByRole('heading', { name: /Create your account/i })).toBeVisible();
    await page.getByLabel(/Full name/i).fill('Test User');
    await page.getByLabel(/Mobile number/i).fill('9876543210');
    await page.getByLabel(/Email/i).fill('test@example.com');
    await page.getByRole('button', { name: /Send OTP/i }).click();
    await expect(page.getByText(/Demo OTP sent/i)).toBeVisible();
  });

  test('admin login page loads staff access UI', async ({ page }) => {
    await page.goto(localPage('admin-login.html'));

    await expect(page.getByRole('heading', { name: /Secure staff access/i })).toBeVisible();
    await expect(page.getByPlaceholder(/admin@landlords.in/i)).toBeVisible();
    await expect(page.getByRole('button', { name: /Login to Admin/i })).toBeVisible();
  });
});
