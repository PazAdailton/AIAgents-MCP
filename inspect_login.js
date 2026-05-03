const { chromium } = require('@playwright/test');
(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  try {
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    const inputs = await page.locator('input').all();
    for (let i = 0; i < inputs.length; ++i) {
      const input = inputs[i];
      console.log(i, {
        tag: await input.evaluate(n => n.tagName),
        id: await input.evaluate(n => n.id),
        name: await input.evaluate(n => n.name),
        type: await input.evaluate(n => n.type),
        placeholder: await input.evaluate(n => n.placeholder),
        value: await input.evaluate(n => n.value),
        outerHTML: await input.evaluate(n => n.outerHTML)
      });
    }
    const buttons = await page.locator('button, input[type=submit]').all();
    for (let i = 0; i < buttons.length; ++i) {
      const btn = buttons[i];
      console.log('btn', i, await btn.evaluate(n => ({ tag: n.tagName, type: n.type, text: n.innerText, outerHTML: n.outerHTML })));
    }
  } catch(e){ console.error(e); }
  await browser.close();
})();
