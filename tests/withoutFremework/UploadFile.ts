import { Browser, BrowserContext, chromium, Locator, Page } from "@playwright/test";



async function fileUploadExample() {
    let browser: Browser = await chromium.launch({
        headless: false
    });

    let context: BrowserContext = await browser.newContext();
    let page: Page = await context.newPage();

    await page.goto('https://the-internet.herokuapp.com/upload');

    await page.locator('#file-upload').setInputFiles('D:/TestCheckCheck.png');

    await page.locator('#file-submit').click();
}

fileUploadExample();