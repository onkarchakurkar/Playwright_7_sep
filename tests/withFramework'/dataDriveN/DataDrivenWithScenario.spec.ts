
import { test, expect } from "@playwright/test";
import loginScenarioData from "../../../test_Data/loginDataWithScenario.json";

test(`Verify login of sauce demo with valid credentials ${loginScenarioData.validUser}`, async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.waitForTimeout(1000);
    await page.getByPlaceholder('Username').fill(loginScenarioData.validUser.username);
    await page.waitForTimeout(1000);
    await page.getByPlaceholder('Password').fill(loginScenarioData.validUser.password);
    await page.locator('#login-button').click();
    await page.waitForTimeout(1000);

    await expect(await page.getByText('Products')).toBeVisible();

})

test(`Verify login of sauce demo with invalid credentials ${loginScenarioData.invalidUser}`, async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.waitForTimeout(1000);
    await page.getByPlaceholder('Username').fill(loginScenarioData.invalidUser.username);
    await page.waitForTimeout(1000);
    await page.getByPlaceholder('Password').fill(loginScenarioData.invalidUser.password);
    await page.waitForTimeout(1000);
    await page.locator('#login-button').click();
    await page.waitForTimeout(1000);

    await expect(await page.locator("//h3[@data-test='error']")).toBeVisible();

});
