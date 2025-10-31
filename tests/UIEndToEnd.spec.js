const {test,expect}= require('@playwright/test');
//const { execPath } = require('process');

test('Web Client App login', async ({ page }) => {
   //js file- Login js, DashboardPage
   const email = "job.rahulsingh@gmail.com";
   const productName = "ZARA COAT 3";
   const products = page.locator(".card-body");
   await page.goto("https://rahulshettyacademy.com/client");
   await page.locator("#userEmail").fill(email);
   await page.locator("#userPassword").fill("Admin.123!");
   await page.locator("[value='Login']").click();
   await page.waitForLoadState('networkidle');
   await page.locator(".card-body b").first().waitFor();
   const titles = await page.locator(".card-body b").allTextContents();
   console.log(titles); 
  const parent =await page.locator("div.card-body");
  const count  = await page.locator("div.card-body").count();
  for(let i=0 ;i<count;i++)
  {
    if (await parent.nth(i).locator("b").textContent()===productName);
    await parent.nth(i).locator("text= Add To Cart").click();
    break;

  }
  await page.locator("button[routerlink*='cart']").click()
  await page.locator("div li").last().waitFor();
  const bool =await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
  await expect(bool).toBeTruthy();
  await page.locator("button:has-text('Buy Now')").click();
  await page.locator("input[placeholder='Select Country']").pressSequentially("ind",{delay :150})
  const dropDown =page.locator(".ta-results");
  await dropDown.waitFor();
  const count2 = await dropDown.locator("button").count();
  for( let j=0;j<count2;j++)
  {
    if(await dropDown.locator("button").nth(j).textContent()===" India"){
        await dropDown.locator("button").nth(j).click();
        break;
    }
  }

  //const emailId =await page.locator(".user__name [type='text']").first().textContent();
  await expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
  await page.locator(".action__submit ").click();
  //await page.locator(".hero-primary").toHaveText(" Thankyou for the order. ");
  expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
  const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();

  console.log(orderId);
  await page.locator("label[routerlink*='myorder']").click();
  await page.locator("tr.ng-star-inserted").last().waitFor();
  const mainLoc = page.locator("tr.ng-star-inserted");
  const count4= await page.locator("tr.ng-star-inserted").count();
  for (let l=0 ;l<count4;l++)
  {
    
  
    if(orderId.includes(await page.locator("tr.ng-star-inserted").nth(l).textContent()))
    {
        //td button
        console.log(await page.locator("tr.ng-star-inserted").nth(l).textContent());
        await page.locator("tr.ng-star-inserted").nth(l).locator("td button").click();
        break;

    }
  }


});