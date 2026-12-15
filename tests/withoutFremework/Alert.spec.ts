import{test, expect,chromium} from "@playwright/test";

test("alert Handndling", async ()=>{

    let browser = await chromium.launch({
        headless:false
    })
    let context = await browser.newContext();
    let page = await context.newPage();

    await page.goto("https://www.letskodeit.com/practice");

    // handling alert
    page.on("dialog", async dialog =>{
      await dialog.accept();
      console.log(await dialog.message());
    })


    await page.locator("#alertbtn").click();
    await page.waitForTimeout(3000);
    await page.locator("#bmwcheck").check();
    await page.waitForTimeout(3000);
    await expect(page.locator("#bmwcheck")).toBeChecked();
})

test("Confirm alert Handndling", async ({page})=>{
    await page.goto("https://www.letskodeit.com/practice");
    
    page.on("dialog", async dialog =>{
        console.log(await dialog.message());
        await dialog.dismiss();
    })

    await page.locator("#confirmbtn").click();
    await page.waitForTimeout(3000);

    await page.locator("#bmwcheck").check();
    await page.waitForTimeout(3000);
    await expect(page.locator("#bmwcheck")).toBeChecked();

    
})