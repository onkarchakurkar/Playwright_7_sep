

import { Browser, BrowserContext, chromium, Locator, Page } from "@playwright/test";



async function screenshotExample() {
    let browser: Browser = await chromium.launch({
        headless: false
    });

    let context: BrowserContext = await browser.newContext();
    let page: Page = await context.newPage();

    await page.goto('https://www.letskodeit.com/practice');

    const time = Date.now();

    //Capture screenshot of full page
    // await page.screenshot({
    //     path : `D:/TestCheckCheck_${time}.png`,
    //     fullPage : true
    // })

    //Capture screenshot of focused page
    // await page.screenshot({
    //     path: `D:/TestCheckCheck_${time}.png`,
    //     fullPage: false
    // })


    //cpature screenshot of element
    const element = await page.locator('#openwindow');
    await element.screenshot({
        path: `D:/TestCheckCheck_${time}.png`
    });

}

screenshotExample();

