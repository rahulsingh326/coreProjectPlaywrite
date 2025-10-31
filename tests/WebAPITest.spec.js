const {test,expect,request}= require('@playwright/test');

const loginPayLoad ={userEmail:"job.rahulsingh@gmail.com",userPassword:"Admin.123!"};
const orderPayLoad = {orders:[{country:"India",productOrderedId:"68a961459320a140fe1ca57a"}]};
let token;
let orderId;

test.beforeAll(async()=>{


const apiContext =await request.newContext();
const loginResponse =await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",

 {
    data:loginPayLoad
 })
expect(loginResponse.ok()).toBeTruthy();
const loginResponseJson= await loginResponse.json();
token =loginResponseJson.token;
console.log(token);


const orderRresponse =await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
     {
        data : orderPayLoad,
        headers : {'Authorization': token, 
                  'Content-Type'  : 'application/json'    
                  },

    })

    const orderResponseJson= await orderRresponse.json();
    console.log(orderResponseJson);
    orderId = orderResponseJson.orders[0];
    console.log(orderId);
    


});
test('Web Client App login', async ({ page }) => {
  // await page.pause();
   //js file- Login js, DashboardPage
   page.addInitScript(value=>{
    window.localStorage.setItem("token",value)
   },token);

   
   const email = "job.rahulsingh@gmail.com";
   const productName = "ZARA COAT 3";
   //const products = page.locator(".card-body");
   await page.goto("https://rahulshettyacademy.com/client");
   
    await page.locator(".card-body b").first().waitFor();
   const titles = await page.locator(".card-body b").allTextContents();
   console.log(titles); 

 await page.locator("button[routerlink*='myorder']").click();
  await page.locator("tr.ng-star-inserted").last().waitFor();
  const mainLoc = page.locator("tr.ng-star-inserted");
   const count4= await page.locator("tr.ng-star-inserted").count();
  for (let l=0 ;l<count4;l++)
  {
    
   await page.pause()
    if(orderId.includes(await page.locator("tr.ng-star-inserted").nth(l).textContent()))
    {
        //td button
        console.log(await page.locator("tr.ng-star-inserted").nth(l).textContent());
        await page.locator("tr.ng-star-inserted").nth(l).locator("td button").click();
        break;

    }
  }



});