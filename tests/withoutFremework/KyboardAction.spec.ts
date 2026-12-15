import{test, expect, chromium} from "@playwright/test";

test("Keyboard Action", async ({}) => {
   let browser = await chromium.launch({
    headless:false
   });
   let context = await browser.newContext();
   let page = await context.newPage();
   await page.goto("https://qa-practice.netlify.app/double-click");
   await page.waitForTimeout(2000);
   //double click on the button
   await page.locator("#double-click-btn").dblclick();
   await expect(page.locator("#double-click-result")).toHaveText("Congrats, you double clicked!");

})

test("rightClick", async ({}) => {
    let browser = await chromium.launch({
        headless:false
    });
    let context = await browser.newContext();
    let page = await context.newPage();
    await page.goto("https://swisnl.github.io/jQuery-contextMenu/demo.html");
    await page.waitForTimeout(2000);
    //right click on the button
    await page.getByText("right click me").click({ button: "right" });
});
