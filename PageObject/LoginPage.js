const { expect ,test} = require("@playwright/test");



class LoginPage {

    constructor(page) {
        this.page = page;
        this.userId = page.locator("#pydLogin_txtUserid");
        this.pwd = page.locator("#pydLogin_txtUserPwd");
        this.signInBtn = page.locator("#pydLogin_btnLogin");
        this.welcomeMsg = page.locator("#lblUserName");
    }

    async navigateToURL() {
               await this.page.goto("https://pyramidcore.pyramidci.com/Security/PCILoginNew.aspx");
                await this.page.waitForLoadState('networkidle');
                await this .page.waitForLoadState("domcontentloaded");
                
         
        

    }

    async validateLogin(userId, pwd) {
        await this.userId.type(userId);
        await this.pwd.type(pwd);
        await this.signInBtn.click();
        await this.page.waitForLoadState('networkidle');
    }

    async validateHomePageTitle(title)
    {
      const homePageTitle = (await this.page.title()).trim();
      expect(homePageTitle).toBe(title);
    }
}

module.exports = { LoginPage }