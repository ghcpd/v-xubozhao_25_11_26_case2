const puppeteer = require('puppeteer');

async function run() {
  const url = process.env.E2E_URL || 'http://localhost:3000';
  const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] });
  const page = await browser.newPage();
  page.setDefaultTimeout(10000);
  try {
    await page.goto(url);
    await page.waitForSelector('.add-todo-input');
    await page.type('.add-todo-input', 'E2E Todo');
    await page.select('.add-todo-priority', 'high');
    await page.click('.add-todo-button');
    await page.waitForSelector('.todo-text');
    const text = await page.$eval('.todo-text', el => el.textContent);
    if (text !== 'E2E Todo') throw new Error('Added todo not found');
    console.log('E2E check: added todo found');

    // Toggle
    await page.click('.todo-checkbox');
    console.log('E2E check: toggle done');

    // Delete
    await page.click('.delete-btn');
    console.log('E2E check: delete done');
  } catch (err) {
    console.error('E2E failed:', err);
    await browser.close();
    process.exit(1);
  }
  await browser.close();
  console.log('E2E script finished successfully.');
}

run();
