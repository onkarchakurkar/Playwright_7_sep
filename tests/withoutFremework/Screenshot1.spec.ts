
import{test, Page, }from "@playwright/test";
    //Capture screenshot of full page
 const time = Date.now();
test("screenshot", async ({page})=>{
    await page.goto("https://www.letskodeit.com/practice");

await page.screenshot({path: `D:/TestCheckCheck_${time}.png`, fullPage: true});
})

    //Capture screenshot of focused page
test("screenshot1", async ({page})=>{
    await page.goto("https://www.letskodeit.com/practice");
    await page.screenshot({
        path: `D:/TestCheckCheck_${time}.png`,
        fullPage: false})
    })

        //cpature screenshot of element
 test("element screenshot", async ({page})=>{
   
    const element = await page.locator("#openwindow");
    
    await page.goto("https://www.letskodeit.com/practice");

    await element.screenshot({
        path: `d:/singleElementCheck_${time}.png`
        ,
    })
   
 })