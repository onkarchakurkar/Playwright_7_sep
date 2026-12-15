
import{ test, expect, Browser, chromium} from '@playwright/test';
test('Video Record', async () => {

const browser = await chromium.launch({
    headless:false
})
const context = await browser.newContext({
recordVideo: {
    dir: 'D:/classes'
}
})
const page = await context.newPage()

await page.goto('https://www.letskodeit.com/practice');

      //Handle tabs in broser
    const [child] = await Promise.all([
        context.waitForEvent('page'),
        page.locator('#opentab').click()
    ]);

    //apply wait for new window
    await child.waitForLoadState();

    //perform action on child window
    await child.getByText('INTERVIEW').click();
    await child.waitForTimeout(3000);

    //print title of child window
    console.log(await child.title());

    await child.close();

    //bringTOFront() used to jump from child to parent window

    await page.bringToFront();

    await page.locator('#bmwcheck').click();
    await child.waitForTimeout(3000);

    page.close();
})
