import {test,Locator, Page, expect} from "@playwright/test";

test("File download", async ({page}) => {
    await page.goto('https://demo.automationtesting.in/FileDownload.html');
    await expect(await page.getByText("File Download Demo for Automation")).toBeVisible();
    
    const [download] = await Promise.all([
        page.waitForEvent('download'),
        page.locator('.btn btn-primary').click()
    ])

    await download.saveAs(" ");


})
    