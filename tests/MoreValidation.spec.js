const{test , expect} =require("@playwright/test");
const path = require("path");

test("More Validation, Hidden element ,JavaScript popup and others", async ({page})=>{
           await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
           /* await page.goto("https://google.com");
           await page.goBack();
           await page.goForward(); */
           await expect(page.locator("#displayed-text")).toBeVisible();
           await page.locator("#hide-textbox").click();
           await expect(page.locator("#displayed-text")).toBeHidden();
           await page.pause()
           page.on("dialog",dialog=>dialog.accept());
           await page.locator("#confirmbtn").click();
           await page.locator("#mousehover").hover();
          const framePage =page.frameLocator("#courses-iframe");
          await framePage.locator("a[href*='lifetime-access']:visible").click();
          

})

test("Screeen Shot Capture Method", async ({page})=>{
           await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
           /* await page.goto("https://google.com");
           await page.goBack();
           await page.goForward(); */
           await expect(page.locator("#displayed-text")).toBeVisible();
           await page.locator("#displayed-text").screenshot({path:'partial.jpg'})
           await page.locator("#hide-textbox").click();
           //await page.Screeen({path:'screen1.png'})
           
           await  page.screenshot({path:'Screen1.png'})
           await expect(page.locator("#displayed-text")).toBeHidden();
          // await page.pause()
           page.on("dialog",dialog=>dialog.accept());
           await page.locator("#confirmbtn").click();
           await page.locator("#mousehover").hover();
          const framePage =page.frameLocator("#courses-iframe");
          await framePage.locator("a[href*='lifetime-access']:visible").click();
          

})