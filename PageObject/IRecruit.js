const { expect } = require('@playwright/test');

class IRecruit {
  constructor(page) {
    this.page = page;
    this.topFrame = null;
    this.iRecruitPage = null; // stores the new tab's page handle
  }

  async waitForFrames() {
    await this.page.waitForLoadState('domcontentloaded');
    this.topFrame = this.page.frame({ name: 'top' });

    if (!this.topFrame) {
      throw new Error('Top frame not found while initializing IRecruit');
    }
  }

  async initialize() {
    await this.waitForFrames();
    this.iRecruitLink = this.topFrame.locator('#HeaderMenu1_ibtniRecruit');
  }

  async clickIRecruit() {
    await this.initialize();

    // Wait for the new tab to open when clicking iRecruit
    const [newPage] = await Promise.all([
      this.page.context().waitForEvent('page'),
      this.iRecruitLink.click(),
    ]);

    this.iRecruitPage = newPage;
    await newPage.waitForLoadState('domcontentloaded');
    console.log('iRecruit opened in a new tab.');

    return newPage;
  }

  async getIRecruitWindow() {
    if (!this.iRecruitPage) {
      throw new Error('iRecruit page not initialized. Call clickIRecruit() first.');
    }
    return this.iRecruitPage;
  }
}

module.exports = { IRecruit };
