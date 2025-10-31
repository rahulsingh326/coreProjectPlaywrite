const { test, expect } = require('@playwright/test');
const { CsvUtil } = require('../Utils/CsvUtil');
let JsonUtil;
try {
  JsonUtil = require('../Utils/JsonUtil').JsonUtil;
} catch (e) {
  JsonUtil = null;
}

// Data-driven sanity test using TestData.csv (and optionally TestData.json)
test.describe('Data-Driven Sanity (Using Excel/CSV/JSON)', () => {
  test('CSV rows: login should either succeed or show an error', async ({ browser }) => {
    // Load CSV rows (CsvUtil will throw if file missing)
    let rows = [];
    try {
      const csv = new CsvUtil('TestData.csv');
      rows = csv.readCsv();
    } catch (e) {
      test.skip(true, `Skipping: unable to read TestData.csv - ${e.message}`);
    }

    // Try to load JSON helper if present; it's optional
    let json = null;
    if (JsonUtil) {
      try {
        json = new JsonUtil('TestData.json');
      } catch (e) {
        // not fatal; continue without JSON
        json = null;
      }
    }

    if (!rows || rows.length === 0) {
      test.skip(true, 'No CSV rows found');
    }

    for (const row of rows) {
      const url = (row.url && row.url.trim()) || (json && json.getValueByPath && json.getValueByPath('environments.qa.login.url')) || 'https://rahulshettyacademy.com/loginpagePractise/';
      const username = row.username || '';
      const password = row.password || '';

      test.info().annotations.push({ type: 'data-row', description: row.tag || '<no-tag>' });
      console.log(`Running data row: tag=${row.tag} url=${url} username=${username}`);

      // Create isolated context per row
      const context = await browser.newContext();
      const page = await context.newPage();

      // Navigate (domcontentloaded is fast and safe here)
      await page.goto(url, { waitUntil: 'domcontentloaded' });

      // Fill username/password using best-effort selectors
      if (await page.locator('#username').count() > 0) {
        await page.locator('#username').fill(username);
      } else if (await page.locator("input[name='username']").count() > 0) {
        await page.locator("input[name='username']").fill(username);
      } else {
        console.warn('No username field found on page');
      }

      if (await page.locator('#password').count() > 0) {
        await page.locator('#password').fill(password);
      } else if (await page.locator("input[name='password']").count() > 0) {
        await page.locator("input[name='password']").fill(password);
      } else {
        console.warn('No password field found on page');
      }

      // Submit (prefer button click, fallback to Enter)
      if (await page.locator('#signInBtn').count() > 0) {
        await Promise.all([
          page.waitForNavigation({ waitUntil: 'networkidle', timeout: 7000 }).catch(() => {}),
          page.locator('#signInBtn').click().catch(() => {}),
        ]);
      } else {
        if (await page.locator('#password').count() > 0) {
          await page.locator('#password').press('Enter').catch(() => {});
        } else {
          // attempt generic submit
          await page.keyboard.press('Enter').catch(() => {});
        }
      }

      // Wait briefly for UI to update
      await page.waitForTimeout(1000);

      const leftPanel = page.locator('.card-body a');
      const errorBanner = page.locator("div[style*='block']");

      if (await leftPanel.count() > 0) {
        console.log(`Row ${row.tag}: login likely succeeded (found ${await leftPanel.count()} left-panel items).`);
        await expect(leftPanel.first()).toBeVisible();
      } else if (await errorBanner.count() > 0) {
        const txt = (await errorBanner.first().textContent()) || '';
        console.log(`Row ${row.tag}: login error banner text: "${txt.trim()}"`);
        expect(txt.toLowerCase()).toContain('incorrect');
      } else {
        console.warn(`Row ${row.tag}: neither left-panel nor error banner detected`);
        // Provide diagnostic info in assertion to fail
        const currentUrl = await page.url();
        await context.close();
        throw new Error(`Row ${row.tag}: ambiguous result after login attempt. currentUrl=${currentUrl}`);
      }

      await context.close();
    }
  });
});
