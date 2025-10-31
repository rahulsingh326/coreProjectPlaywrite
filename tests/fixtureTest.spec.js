import { test, expect } from '../fixtures/myFixtures';


test('Basic Login Test', async ({ loginPage }) => {
    await loginPage.navigateToURL();
   await loginPage.validateLogin('', '');
   await loginPage.validateHomePageTitle('PyramidCore Home Page.');
    // Add more assertions or interactions as needed
});