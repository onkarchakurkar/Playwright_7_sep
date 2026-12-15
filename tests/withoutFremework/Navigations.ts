
import { Browser, BrowserContext, chromium, firefox, Page, webkit } from "@playwright/test";



async function navigationExample() {
    let browser: Browser = await chromium.launch({
        headless: false
    });

    let context: BrowserContext = await browser.newContext();
    let page: Page = await context.newPage();

    await page.goto('https://mail.rediff.com/cgi-bin/login.cgi');

    await page.waitForTimeout(2000);

    await page.getByText('Forgot password?').click();
    await page.waitForTimeout(2000);

    //Go to the back
    await page.goBack();
    await page.waitForTimeout(2000);

    //Go to the forward
    await page.goForward();
    await page.waitForTimeout(2000);

    //Go to the forward
    await page.reload();

}

navigationExample();


//Test Summery
//PreRequsite
//Test Steps
//Test Data
//Expected Result