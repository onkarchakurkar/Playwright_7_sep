
import { Browser, BrowserContext, chromium, Locator, Page } from "@playwright/test";



async function elementVisibilitynExample() {
    let browser: Browser = await chromium.launch({
        headless: false
    });

    let context: BrowserContext = await browser.newContext();
    let page: Page = await context.newPage();

    await page.goto('https://www.letskodeit.com/practice');

    //isEnanled()/isDisabled()
    //It checked where element is enabled or disabled & it returen boolean

    // const textBox: Locator = await page.locator('#enabled-example-input');
    // const enabledBtn: Locator = await page.locator('#enabled-button');
    // const disabledBtn: Locator = await page.locator('#disabled-button');

    // console.log(await textBox.isEnabled()); //true
    // await disabledBtn.click();

    // console.log(await textBox.isDisabled()); //true
    // await enabledBtn.click();

    // console.log(await textBox.isEnabled()); //true


    //isVisible()/isHidden()
    //It checked where element is display or not & it returen boolean

    const textBox: Locator = await page.locator('#displayed-text');
    const showBtn: Locator = await page.locator('#show-textbox');
    const hiddendBtn: Locator = await page.locator('#hide-textbox');

    console.log(await textBox.isVisible()); //true
    await hiddendBtn.click();

    console.log(await textBox.isHidden()); //true
    await showBtn.click();

    console.log(await textBox.isVisible()); //true
}

elementVisibilitynExample();