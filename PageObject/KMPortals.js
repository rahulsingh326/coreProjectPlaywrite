const { expect } = require('@playwright/test');

class KMPortals {
  constructor(page) {
    this.page = page;
    this.topFrame = null;
    this.kmPortalPage = null; // stores new tab reference
  }

  async waitForFrames() {
    await this.page.waitForLoadState('domcontentloaded');
    this.topFrame = this.page.frame({ name: 'top' });

    if (!this.topFrame) {
      throw new Error('Top frame not found while initializing KMPortal');
    }
  }

  async initialize() {
    await this.waitForFrames();
    this.kmPortalLink = this.topFrame.locator('#HeaderMenu1_ibtnKMPortal');
  }

  async clickKMPortal() {
    await this.initialize();

    // Wait for the new tab to open after clicking KM Portal
    const [newPage] = await Promise.all([
      this.page.context().waitForEvent('page'),
      this.kmPortalLink.click(),
    ]);

    this.kmPortalPage = newPage;
    await newPage.waitForLoadState('domcontentloaded');
    console.log('KM Portal opened in a new tab.');

    return newPage;
  }

  async getKMPortalWindow() {
    if (!this.kmPortalPage) {
      throw new Error('KM Portal page not initialized. Call clickKMPortal() first.');
    }
    return this.kmPortalPage;
  }
}

module.exports = { KMPortals };
