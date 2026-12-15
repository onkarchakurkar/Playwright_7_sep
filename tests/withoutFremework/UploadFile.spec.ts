import{chromium, test, expect} from "@playwright/test";

test("File Upload", async () => {
    let browser = await chromium.launch({
        headless:false
    });
    let context = await browser.newContext();
    let page = await context.newPage();
    
    await page.goto("https://the-internet.herokuapp.com/upload");

    await page.locator("#file-upload").setInputFiles("D:/dummy-profile-picture-410x410.png");
    await page.locator("#file-submit").click();


    await expect(await page.getByText("File Uploaded!")).toBeVisible();
    await expect(await page.locator("#uploaded-files")).toHaveText("dummy-profile-picture-410x410.png");

})