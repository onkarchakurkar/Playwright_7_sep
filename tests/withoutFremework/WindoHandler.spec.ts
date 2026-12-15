
import test, { Browser, BrowserContext, chromium, Locator, Page } from "@playwright/test";

test("Window Handler", async () => {
    let browser: Browser = await chromium.launch({
        headless: false
    });
    let context: BrowserContext = await browser.newContext();
    let page: Page = await context.newPage();
    await page.goto("https://www.letskodeit.com/practice");
    
    const [child] = await Promise.all([
    context.waitForEvent("page"),
    page.locator("#opentab").click()])


    await child.waitForLoadState();
    await child.getByText("INTERVIEW").click();
    await child.waitForTimeout(3000);
    console.log(await child.title());
    await child.close();
    //to comeback to the parent window we have to use bringToFront() method
    await page.bringToFront();
    await page.locator("#bmwcheck").click();
    await child.waitForTimeout(3000);
    page.close();
    browser.close();

})