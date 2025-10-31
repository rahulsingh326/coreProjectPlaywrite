const {test,expect}=require('@playwright/test')
const {LoginPage}=require("../PageObject/LoginPage");


test("Login to Pyramid core", async ({page})=>{
const userName = "";
const pwd = "";   
const expList="Dashboard,Org Chart,Tax Submission,Employee Referral,Project Mgmt,Timesheet,Human Resources,Library Mgmt,Leave Application,Travel,Info Desk,Venue Booking,Org.Capabilities";

/* const loginPage =new LoginPage(page);
await loginPage.navigateToURL();
await loginPage.validateLogin(userName, pwd);  */

await page.goto("https://pyramidcore.pyramidci.com/Security/PCILoginNew.aspx");
await page.locator("#pydLogin_txtUserid").fill("")
await page.locator("#pydLogin_txtUserPwd").fill("");
await page.locator("#pydLogin_btnLogin").click(); 
const homePageTitle =(await page.title()).trim();
expect(homePageTitle).toBe("PyramidCore Home Page.");
//console.log(page.frames().map(f => f.name()));
await page.waitForLoadState('domcontentloaded');

  // Retry until the frame appears
  let contentsFrame;
  for (let i = 0; i < 20; i++) { // retry for ~10 seconds
    contentsFrame = page.frames().find(f => f.url().includes('PCIleft.aspx'));
    if (contentsFrame) break;
    await page.waitForTimeout(500);
  }

  if (!contentsFrame) throw new Error('Contents frame not found!');
 const dashBoard=  await contentsFrame.locator('text="Dashboard"')
 const isView =await dashBoard.isVisible();
 console.log(isView);
 const ticketView = await contentsFrame.locator('text="Tickets"');
 const isViewTicket =await ticketView.isVisible()
 console.log(isViewTicket,"+++++++++++++");
 const isViewTicketHid =await ticketView.isHidden();
 console.log(isViewTicketHid,"+++++++++++++++++++++++++++++")


  // Now safely get the element count
  const allElements = contentsFrame.locator("*[id*='PCIMenut']");
const count = await allElements.count();
let allVisible="";
let visibleCount = 0;
for (let i = 0; i < count; i++) {
    if (await allElements.nth(i).isVisible()) {
        console.log(await allElements.nth(i).allTextContents())
       if((await allElements.nth(i).allTextContents()).toString().length>1)
       {
        allVisible= allVisible+","+await allElements.nth(i).allTextContents()
         visibleCount++;

       }
       
    }
}

console.log('Visible menu items:', visibleCount);
let actList =allVisible.trim().substring(1,allVisible.trim().length);
console.log(allVisible.trim().substring(1,allVisible.trim().length))
expect(actList).toBe(expList);
//****************************************Validation For Home Page Elements************************** */

let sideElements =expList.split(",");
for (const element of sideElements) {
  const locator = contentsFrame.locator(`text="${element}"`);
  // example: click or read text
  await locator.click();  
  await contentsFrame.waitForLoadState("networkidle");
  
  let text="";
  console.log("click performed on elements " +element);
  const mainFrame = await page.frame({ name: 'main' });
  if(element==="Dashboard")
  {
    // await page.pause();
  
  text =await mainFrame.locator("label[for='rdTeam']").textContent();
  console.log(text+" Dash Bard elemet")
  }else if(element==="Org Chart")
  {
    text =await mainFrame.locator("#ImgBtnWhereAmI").getAttribute("name");
    console.log(text,"Organization Chart");
   // await page.pause();
    //.blue15
  }
  else if(element==="Tax Submission")
  {
    text =await mainFrame.locator("#dgMstrProject").textContent();
    console.log(text,"Tax Submission");
    //#dgMstrProject


  }
  else if(element==="Employee Referral")
  {
    text =await mainFrame.locator(".card-header.header").textContent();
    console.log(text,"--Tax Submission");
   

  }
  else if(element==="Project Mgmt"){

  }
    else if(element==="Timesheet"){
    
  }
    else if(element==="Human Resources"){
    
  }
    else if(element==="Library Mgmt"){
    
  }
    else if(element==="Leave Application"){
    
  }
  else if(element==="Travel"){
    
  }
  else if(element==="Info Desk"){
    
  }
  else if(element==="Venue Booking"){
    
  }
  else if(element==="Org.Capabilities"){
    
  }
  else {
    console.log("Optaion does not match");
  }

 // await page.pause();
  // or await locator.innerText();




}
let topOption=[];
const topFrame = page.frame({ name: 'top' });//.topicn
//const visibleLinks = topFrame.locator("svg[id='Layer_1']", { visible: true });
const visibleLinks = topFrame.locator(".topicn", { visible: true });
const countTop = await visibleLinks.count();
console.log(countTop);
for(let i=0 ;i<countTop;i++){
let optionsOnTop = (await visibleLinks.nth(i).textContent()).trim()
console.log(optionsOnTop);
topOption.push(optionsOnTop);
}

console.log(topOption);

 




})
