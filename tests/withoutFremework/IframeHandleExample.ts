import { Browser, BrowserContext, chromium, Locator, Page } from "@playwright/test";



async function IFrameHandleExample() {
    let browser: Browser = await chromium.launch({
        headless: false
    });

    let context: BrowserContext = await browser.newContext();
    let page: Page = await context.newPage();

    await page.goto('https://jqueryui.com/datepicker/');

    //get all frame from webpage
    const f = page.frames();
    console.log(f.length);

    //FrameLocator
    const f = await page.frameLocator('.demo-frame');
    await f.locator('#datepicker').click();

    //Locate element by URL
    const frame = page.frame({
        url : 'https://jqueryui.com/resources/demos/datepicker/default.html'
    });
    await frame?.locator('#datepicker').click();

    //Get all frames URL from page
    for(const f of page.frames()){
        console.log(f.url());
    }
}

IFrameHandleExample();