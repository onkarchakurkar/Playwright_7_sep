import{test, expect} from "@playwright/test";
import{ExcelReader} from  "./ExcelReader";


//Read the data from excel
const excelLoginData = ExcelReader.readExcel("C:\\Users\\HP\\Desktop\\test1.xlsx", "logindata")

test(`Verify login of sauce demo with valid credentials ${excelLoginData.Username}`, async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.waitForTimeout(1000);
    await page.getByPlaceholder('Username').fill(excelLoginData[0].user1);
    await page.waitForTimeout(1000);
    await page.getByPlaceholder('Password').fill(excelLoginData[0].password);
    await page.waitForTimeout(1000);
    await page.locator('#login-button').click();
    await page.waitForTimeout(1000);

});
