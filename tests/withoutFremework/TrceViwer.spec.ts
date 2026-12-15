import{ test, expect, Browser, chromium} from '@playwright/test';


test('Trace Viewer', async () => {

const browser = await chromium.launch({
    headless:false
})
const context = await browser.newContext();
await context.tracing.start({
    screenshots:true,
    snapshots:true
})

const page = await context.newPage()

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
})