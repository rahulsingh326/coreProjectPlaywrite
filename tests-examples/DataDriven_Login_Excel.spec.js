const { test, expect } = require('@playwright/test');
const { ExcelUtil } = require('../Utils/ExcelUtil');

// Excel-driven login test. Expects an Excel file `TestData.xlsx` in repo root
// with a sheet named 'Data' or 'Sheet1' containing columns: tag, username, password, url
test.describe('Data-Driven Sanity (Excel)', () => {
  test('Excel rows: login should either succeed or show an error', async ({ browser }) => {
    let excel;
    try {
      excel = new ExcelUtil('TestData.xlsx');
    } catch (e) {
      test.skip(true, `Skipping: ${e.message}`);
    }

    // Helper to read rows: we expect first column to be tag and first row header
    const sheetCandidates = ['Data', 'Sheet1'];
    let sheetName = null;
    for (const name of sheetCandidates) {
      try {
        await excel.loadSheet(name);
        sheetName = name;
        break;
      } catch (err) {
        // ignore and try next
      }
    }

    if (!sheetName) {
      test.skip(true, `Skipping: no sheet named ${sheetCandidates.join(' or ')} found in TestData.xlsx`);
    }

    // Read rows manually via loadSheet to get all rows
    const sheet = await excel.loadSheet(sheetName);
    const header = sheet.getRow(1);
    const headers = [];
    for (let i = 1; i <= header.cellCount; i++) {
      headers.push(header.getCell(i).value ? header.getCell(i).value.toString().trim() : `col${i}`);
    }

    const rows = [];
    sheet.eachRow((row, rowNumber) => {
      if (rowNumber === 1) return; // skip header
      const obj = {};
      for (let i = 1; i <= header.cellCount; i++) {
        const key = headers[i - 1] || `col${i}`;
        const cell = row.getCell(i).value;
        obj[key] = cell ? cell.toString().trim() : '';
      }
      rows.push(obj);
    });

    if (!rows.length) test.skip(true, 'No data rows found in Excel sheet');

    for (const row of rows) {
      const url = row.url || 'https://rahulshettyacademy.com/loginpagePractise/';
      const username = row.username || '';
      const password = row.password || '';

      console.log(`Excel row tag=${row.tag} url=${url} username=${username}`);

      const context = await browser.newContext();
      const page = await context.newPage();

      await page.goto(url, { waitUntil: 'domcontentloaded' });

      if (await page.locator('#username').count() > 0) {
        await page.locator('#username').fill(username);
      }
      if (await page.locator('#password').count() > 0) {
        await page.locator('#password').fill(password);
      }

      if (await page.locator('#signInBtn').count() > 0) {
        await Promise.all([
          page.waitForNavigation({ waitUntil: 'networkidle', timeout: 7000 }).catch(() => {}),
          page.locator('#signInBtn').click().catch(() => {}),
        ]);
      } else {
        if (await page.locator('#password').count() > 0) await page.locator('#password').press('Enter').catch(()=>{});
      }

      await page.waitForTimeout(1000);

      const leftPanel = page.locator('.card-body a');
      const errorBanner = page.locator("div[style*='block']");

      if (await leftPanel.count() > 0) {
        await expect(leftPanel.first()).toBeVisible();
      } else if (await errorBanner.count() > 0) {
        const txt = (await errorBanner.first().textContent()) || '';
        expect(txt.toLowerCase()).toContain('incorrect');
      } else {
        const currentUrl = await page.url();
        await context.close();
        throw new Error(`Excel row ${row.tag || '<no-tag>'}: ambiguous result after login attempt. currentUrl=${currentUrl}`);
      }

      await context.close();
    }
  });
});
