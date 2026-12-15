
import{ test, Page, expect } from "@playwright/test";
import loginDate from "../../../test_Data/loginData.json";

//data driven testing using json file

for(const data of loginDate){ 
test(`Verify normal test case ${data.username + " " + data.password}`, async ({ page }) => {
   await page.goto('https://www.saucedemo.com/');
        await page.waitForTimeout(1000);
        await page.getByPlaceholder('Username').fill(data.username);
        await page.waitForTimeout(1000);
        await page.getByPlaceholder('Password').fill(data.password);
        await page.waitForTimeout(1000);
        await page.locator('#login-button').click();
        await page.waitForTimeout(1000);

      if(data.result == 'sucess'){
        await expect(await page.getByText('Products')).toBeVisible();
      }else{
        await expect(await page.locator("//h3[@data-test='error']")).toBeVisible();
        }
});
}