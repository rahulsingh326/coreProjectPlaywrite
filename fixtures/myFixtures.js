const { test: base, expect } = require('@playwright/test');
const {LoginPage}=require("../PageObject/LoginPage");
const { APIUtils } = require('../Utils/APIUtils');

const test = base.extend({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
    console.log('LoginPage fixture teardown if needed');
  },
  apiUtils: async ({ request }, use) => {
    const apiUtils = new APIUtils(request);
    await use(apiUtils);
  }
});

module.exports = { test, expect }; // <-- export both clearly
