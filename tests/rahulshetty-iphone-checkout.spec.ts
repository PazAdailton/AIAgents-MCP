import { expect, test, chromium } from '@playwright/test';

test('login, add iphone X to cart, checkout and confirm product', async () => {
  const browser = await chromium.launch({ headless: false, slowMo: 100 });
  const context = await browser.newContext();
  const page = await context.newPage();

  try {
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

    await page.getByLabel('Username').fill('rahulshettyacademy');
    await page.getByLabel('Password').fill('Learning@830$3mK2');
    await page.getByRole('checkbox', { name: /I Agree to the terms and conditions/i }).check();
    await page.getByRole('button', { name: 'Sign In' }).click();

    await page.waitForURL('**/shop', { timeout: 15000 });
    await expect(page).toHaveURL(/.*shop/);

    const iphoneCard = page.locator('.card', { hasText: 'iphone X' });
    await expect(iphoneCard).toBeVisible();
    await iphoneCard.locator('button', { hasText: 'Add' }).click();

    const checkoutLink = page.locator('a:has-text("Checkout")');
    await expect(checkoutLink).toBeVisible({ timeout: 15000 });
    await checkoutLink.click();

    await expect(page.locator('text=iphone X')).toBeVisible({ timeout: 15000 });
    await expect(page.locator('h3', { hasText: 'Total' })).toBeVisible();

  } finally {
    await context.close();
    await browser.close();
  }
});
