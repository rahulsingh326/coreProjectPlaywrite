const {test, expect } = require("@playwright/test");

test("calander user case ", async ({page})=>{
    const monthNum ="6";
    const date = "15";
    const year ="2027";
    await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers");
    await page.locator(".react-date-picker__wrapper").click();
    await page.locator(".react-calendar__navigation__label__labelText--from").click();
    await page.locator(".react-calendar__navigation__label__labelText--from").click();
    await page.getByText(year).click();
    await page.locator(".react-calendar__tile.react-calendar__year-view__months__month").nth(Number(monthNum)-1).click();
    await page.locator("//abbr[text()='"+date+"']").click();
    const selectedDate =await page.locator(".react-date-picker__inputGroup>input[name='date']").getAttribute("value");
    console.log("Selected Date is ", selectedDate);







});