const { chromium } = require('@playwright/test');
(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  try {
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    await page.locator('input#username').fill('rahulshettyacademy');
    await page.locator('input#password').fill('Learning@830$3mK2');
    await page.locator('input[type=checkbox]').check();
    await page.locator('button', { hasText: 'Sign In' }).click();
    await page.waitForURL('**/shop', { timeout: 10000 });
    await page.locator('.card').filter({ has: page.locator('h4.card-title', { hasText: 'iphone X' }) }).locator('button').click();
    await page.waitForTimeout(1000);
    await page.locator('a.nav-link', { hasText: 'Checkout' }).click();
    await page.waitForURL('**/checkout', { timeout: 10000 });
    console.log('url=' + page.url());
    const body = await page.innerText('body');
    console.log('body=' + body.slice(0,400).replace(/\n/g,' | '));
    const itemNames = await page.locator('tr td:nth-child(2) div h4').allTextContents();
    console.log('itemNames=' + JSON.stringify(itemNames));
  } catch (e) {
    console.error(e);
  } finally {
    await browser.close();
  }
})();
