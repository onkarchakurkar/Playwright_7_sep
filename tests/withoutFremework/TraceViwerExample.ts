import { Browser, BrowserContext, chromium, Locator, Page } from "@playwright/test";



async function traceviwerDemo() {
    let browser: Browser = await chromium.launch({
        headless: false
    });

    let context: BrowserContext = await browser.newContext();

    //to perform start traceviwer
    await context.tracing.start({
        screenshots: true,
        snapshots: true
    });

    let page: Page = await context.newPage();

    await page.goto('https://demo.automationtesting.in/FileDownload.html');

    const [download] = await Promise.all([
        page.waitForEvent('download'),
        page.locator('.btn-primary').click()
    ]);

    await download.saveAs('D:/Umesh.pdf')

    //to perform stop traceviwer
    await context.tracing.stop({
        path: 'D:/classes/TraceViwer/Sudharam.zip'
    });

    page.close();
}

traceviwerDemo();