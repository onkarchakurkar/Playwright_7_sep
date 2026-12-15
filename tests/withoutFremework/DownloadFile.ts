import { Browser, BrowserContext, chromium, Locator, Page } from "@playwright/test";



async function fileDownloadExample() {
    let browser: Browser = await chromium.launch({
        headless: false
    });

    let context: BrowserContext = await browser.newContext();
    let page: Page = await context.newPage();

    await page.goto('https://demo.automationtesting.in/FileDownload.html');

    await page.screenshot({path: 'D:/screenshot.png', fullPage:true});

    const[download] = await Promise.all([
        page.waitForEvent('download'),
        page.locator('.btn-primary').click()
    ]);
    
    await download.saveAs('D:/Umesh.pdf')

}

fileDownloadExample();