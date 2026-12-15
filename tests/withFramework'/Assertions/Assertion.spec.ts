import { test, Page, expect } from "@playwright/test";

//Componant of test case
//1. Test Summery
//2. Prerequsite
//3. Test Steps
//4. Test Data
//5. Expected Result


//Assertion mainly used to varify the actual result matches with an expected result
//If your assertion get fail then your test case will automatically failed.

test(`Verify Edso Services application`, async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.waitForTimeout(2000);
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.waitForTimeout(2000);
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.waitForTimeout(2000);
    await page.locator('#login-button').click();
    await page.waitForTimeout(2000);
     //Positive Assertion
    await expect(await page.getByText('Products')).toBeVisible();
    //Negative Assertion
    await expect(await page.getByText('Products')).not.toBeVisible();

});


//Type of Assetions
//1. Hard Assert
//2. Soft Assert


//1. Hard Assert
//Hard assert fail immidiately when our assertion get failed.


test(`Verify Edso Services application`, async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.waitForTimeout(2000);
    await expect(await page.getByPlaceholder('Username')).toBeVisible();
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.waitForTimeout(2000);
    await expect(await page.getByPlaceholder('Password')).toBeHidden();
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.waitForTimeout(2000);
    await expect(await page.locator('#login-button')).toBeVisible();
    await page.locator('#login-button').click();
    await page.waitForTimeout(2000);

    //Positive Assertion
    await expect(await page.getByText('Products')).toBeVisible();
});


//1. Soft Assert
//Soft Assert will not terminated the script if any assertion is failed.
//It will return all result at last of test execution


test(`Verify Edso Services application`, async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.waitForTimeout(2000);
    await expect.soft(await page.getByPlaceholder('Username')).toBeHidden();
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.waitForTimeout(2000);
    await expect.soft(await page.getByPlaceholder('Password')).toBeHidden();
    await page.getByPlaceholder('Password').fill('hgjg');
    await page.waitForTimeout(2000);
    await expect.soft(await page.locator('#login-button')).toBeHidden({timeout: 10000});
    await page.locator('#login-button').click();
    await page.waitForTimeout(2000);

    //Positive Assertion
    await expect(await page.getByText('Products')).toBeVisible();
});