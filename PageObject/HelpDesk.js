const { expect } = require('@playwright/test');

class HelpDesk {
  constructor(page) {
    this.page = page;
    this.topFrame = null;
    this.helpDeskPage = null; // use for store the new tab's page object
  }

  async waitForFrames() {
    await this.page.waitForLoadState('domcontentloaded');
    this.topFrame = this.page.frame({ name: 'top' });

    if (!this.topFrame) {
      throw new Error("Top frame not found while initializing HelpDesk");
    }
  }

  async initialize() {
    await this.waitForFrames();
    this.helpDeskLink = this.topFrame.locator('#HeaderMenu1_ibtnHelpDesk');
  }

  async clickHelpDesk() {
    await this.initialize();

    // Wait for new page (tab) to open
    const [newPage] = await Promise.all([
      this.page.context().waitForEvent('page'),  // waits for new tab/window
      this.helpDeskLink.click(),                 // triggers the new window
    ]);

    this.helpDeskPage = newPage;
    await newPage.waitForLoadState('domcontentloaded');
    return newPage; //  return it for further actions
  }

  async getHelpDeskWindow() {
    if (!this.helpDeskPage) {
      throw new Error('HelpDesk page not initialized. Call clickHelpDesk() first.');
    }
    return this.helpDeskPage;
  }
}

module.exports = { HelpDesk };
