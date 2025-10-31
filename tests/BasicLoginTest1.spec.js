const {test,expect}=require('@playwright/test')
const {LoginPage}=require("../PageObject/LoginPage")
const { HomePage } = require('../PageObject/HomePage');
const { ExcelUtil } = require('../Utils/ExcelUtil');
const {JsonUtil}=require('../Utils/JsonUtil')
const {CsvUtil}=require('../Utils/CsvUtil')
const {HelpDesk}=require('../PageObject/HelpDesk');


test("Login to Pyramid core", async ({page})=>{
const excel = new ExcelUtil();
const userName =await excel.getDataByTag("UserCred","Valid_Test", "UserName")
const pwd = await excel.getDataByTag("UserCred","Valid_Test", "Password")  
const expLeftPanList = await excel.getDataByTag("CommonText","LeftPanItemsList","OptonString");
const jsonUtil = new JsonUtil("TestData.json");
const url = jsonUtil.getValueByPath('environments.qa.login.url'); 
const username = jsonUtil.getValueByPath('environments.qa.login.username'); 
const password = jsonUtil.getValueByPath('environments.qa.login.password'); 
console.log(`QA Login Data: ${url} / ${username} / ${password}`);
/* console.log(userName);
console.log(pwd); */
// removed stray page.waitFor call
const csvUtil = new CsvUtil('TestData.csv');

  // Fetch record for specific tag
  const record = csvUtil.getDataByTag('login1');

console.log(`Running test with: ${record.username}, ${record.url}`);
//await page.pause()

const loginPage =new LoginPage(page);
const homePage =new HomePage(page);
const helpDesk = new HelpDesk(page);
await loginPage.navigateToURL();
await loginPage.validateLogin(userName, pwd);  
await loginPage.validateHomePageTitle("PyramidCore Home Page.");
// wait/retry for frames to be available (frames can be slow to attach)
await homePage.waitForFrames();
let attempts = 0;
while (( !homePage.contentsFrame || !homePage.mainFrame ) && attempts < 6) {
  await page.waitForTimeout(500);
  await homePage.waitForFrames();
  attempts++;
}
if (!homePage.contentsFrame || !homePage.mainFrame) {
  throw new Error('Required frames not available after login');
}
await homePage.initilizedLocators();
const leftPanelOptionList = await homePage.getOpitonFromContextMenu();
console.log('Left panel items:', leftPanelOptionList);
// expected vs actual: leftPanelOptionList is actual, expLeftPanList is expected
expect(leftPanelOptionList).toBe(expLeftPanList);
await homePage.clickDashBoard();
await homePage.clickOrgChat();
await homePage.clickTaxSubmission();
await homePage.clickRefer();
await homePage.clickProjectMgnt();
await homePage.clickMyTimeSheet();
await homePage.clickRejectTimeSheet();
await homePage.clickTeamTimeSheet();
//await helpDesk.waitForFrames();
//await helpDesk.initilize();
//await page.pause(); // For Debugging Purpose.
await homePage.getTopMenuOptons();
await helpDesk.clickHelpDesk();
// removed interactive pause to allow unattended runs
console.log("Test");




})
