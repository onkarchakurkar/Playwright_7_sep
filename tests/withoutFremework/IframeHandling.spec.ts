import{test,chromium, expect } from "@playwright/test"

test("Handling Iframes", async () => {
    let browser = await chromium.launch({
        headless:false
    });
    let context = await browser.newContext();
    let page = await context.newPage();

    await page.goto("https://jqueryui.com/datepicker/");
    //get all frame from webpage
    let count = page.frames();
    console.log(count.length);

    //frameLocator
    let frame = await page.frameLocator(".demo-frame");
    await frame.locator("#datepicker").click();

    //Locate element by URL

    let frame1 = page.frame({
        url: "https://jqueryui.com/resources/demos/datepicker/default.html"
    })
    await frame1?.locator("#datepicker").click();

     //Get all frames URL from page
    for(const f of page.frames()){
        console.log(f.url());
    }
})
