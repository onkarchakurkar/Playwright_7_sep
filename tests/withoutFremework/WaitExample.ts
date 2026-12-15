import { Browser, BrowserContext, chromium, Locator, Page } from "@playwright/test";



async function mouseBaseExample() {
    let browser: Browser = await chromium.launch({
        headless: false
    });

    let context: BrowserContext = await browser.newContext();
    let page: Page = await context.newPage();


    //Static Wait
    // await page.goto('https://qa-practice.netlify.app/double-click');
    // await page.waitForTimeout(10000);
    // await page.locator('#double-click-btn').dblclick();


    //Dynamic Wait
    await page.goto('https://qa-practice.netlify.app/double-click');
    await page.waitForURL('https://qa-practice.netlify.app/double-click');
    const e1 = await page.locator('#double-click-btn');

    //waitFor() : Used for dynamic wait
    e1.waitFor({
        state :"visible",
        timeout : 40000
    })
    e1.dblclick();

    //waitForSelector()
    await page.waitForSelector("'#double-click-btn")

    //waitforLoadState()

    await page.waitForLoadState('load', {
        timeout: 1000
    });
}