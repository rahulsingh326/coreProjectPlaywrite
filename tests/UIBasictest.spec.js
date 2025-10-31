const {test,expect} =require('@playwright/test')

test('first playwright test case',async ({browser})=>{
  const newContext=await browser.newContext()
  const page = await newContext.newPage();
  await page.goto("https://www.google.com");
  const pagetitle =await page.title();
  console.log(pagetitle,"page title iis")
  await expect(page).toHaveTitle("Google");
});

test('Second playwrigt test case using Browser context Refrece', async ({page})=>{
         const userName =page.locator("input[name='username']");
         const password = page.locator("input[name='password']")
         const signInBtn =page.locator("#signInBtn");
         const errBlock =page.locator("[style*='block']");
         const phone = page.locator(".card-body a");
         await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
         const pagetitle =await page.title();
         console.log(pagetitle);
         await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");
         await userName.fill("rahulshettyacademy1");
         await password.fill("learning");
         await signInBtn.click();
         const errText = await errBlock.textContent();
         await expect( errBlock).toHaveText("Incorrect username/password.");
         await expect(errBlock).toContainText("Incorrect");
         await userName.fill("");
         await userName.fill("rahulshettyacademy");
         await signInBtn.click();
         console.log(await phone.nth(2).textContent());

         console.log(await phone.first().textContent())
         await expect(phone.first()).toContainText("phone")

} );


test('test for dropdown , readio button', async ({page})=>{
  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  const dropdown= page.locator("select.form-control")
  const Link = page.locator("a[href*='documents-request']");
  await dropdown.selectOption("consult");
  await page.locator("label.customradio").nth(1).click();
  await page.locator("#okayBtn").click();
  await expect(page.locator("label.customradio").nth(1)).toBeChecked();
  console.log(await page.locator("label.customradio").last().isChecked());
  await page.locator("#terms").click();
  await expect(page.locator("#terms")).toBeChecked();
  await page.locator("#terms").uncheck();
  expect(await page.locator("#terms").isChecked()).toBeFalsy();
  await expect(Link).toHaveAttribute("class","blinkingText");




})

test("test of multiple window", async ({browser})=>{

  const context =await browser.newContext();
  const newPage =await context.newPage();
  const userNamr  = newPage.locator("#username");
  const link =newPage.locator("a[href*='documents-request']");

  await newPage.goto("https://rahulshettyacademy.com/loginpagePractise/");
  const [childPage]=await Promise.all([
  context.waitForEvent("page"),
  link.click()
  ])
  const textValue =await childPage.locator(".im-para.red a").textContent();
  console.log(textValue);
  const [split1,split2] =textValue.split("@");
  console.log(split1);
  console.log(split2);
  const[split3, split4] = split2.split(".");
  console.log(split3);
  console.log(split4);
  await userNamr.fill(split3)
  console.log(await userNamr.inputValue())
 




});




test.skip('test_record and playback ', async ({ page }) => {
  await page.goto('https://www.google.com/?zx=1756962130533&no_sw_cr=1');
  await page.getByRole('combobox', { name: 'Search' }).click();
  await page.getByText('param sundari movie full movie').click();
  await page.getByRole('combobox', { name: 'Search' }).click();
  await page.getByRole('combobox', { name: 'Search' }).fill('rahul singh');
  await page.goto('https://www.google.com/?zx=1756962148377&no_sw_cr=1');
  await page.getByRole('link', { name: 'Store' }).click();
  await page.locator('[data-test="nav-links"]').getByRole('link', { name: 'Earbuds' }).click();
  await page.getByRole('main').click();
  await page.getByRole('listitem').filter({ hasText: 'NewPixel Buds Pro' }).getByRole('link').click();
  await page.locator('#pixebudspro2-hero').getByRole('link', { name: 'Buy Pixel Buds Pro' }).click();
});