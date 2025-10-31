// Local Playwright config to run tests in this project only
const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 60 * 1000,
  expect: { timeout: 5000 },
  reporter: [['list']],
  use: {
    browserName: 'chromium',
    headless: false,
    trace: 'retain-on-failure',
  },
});
