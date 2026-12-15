import { Browser, BrowserContext, chromium, Locator, Page } from "@playwright/test";



async function mouseBaseExample() {
    let browser: Browser = await chromium.launch({
        headless: false
    });

    let context: BrowserContext = await browser.newContext();
    let page: Page = await context.newPage();


    //Double click 
    // await page.goto('https://qa-practice.netlify.app/double-click');
    // await page.waitForTimeout(2000);
    // await page.locator('#double-click-btn').dblclick();

    //right click
    // await page.goto('https://swisnl.github.io/jQuery-contextMenu/demo.html');
    // await page.waitForTimeout(2000);
    // await page.getByText('right click me').nth(0).click({
    //     button: 'right'
    // });


    //Mouse Hover
    //     await page.goto('https://www.flipkart.com/');
    //     await page.waitForTimeout(2000);
    //     await page.getByText('✕').click();
    //     await page.waitForTimeout(2000);
    //     await page.getByText('Login').hover();

    //Drag and drop
    // await page.goto('https://selenium08.blogspot.com/2020/01/drag-drop.html');
    // await page.locator('#draggable').first().dragTo(page.locator('#droppable').first());

    //Scroll Down
    // await page.goto('https://mail.rediff.com/cgi-bin/login.cgi');
    // await page.mouse.wheel(0, 2000);        //Scroll Down
    // await page.waitForTimeout(2000);
    // await page.mouse.wheel(0, -2000);       //Scroll Up

    //Scroll Down by Webelement
    //   await page.goto('https://mail.rediff.com/cgi-bin/login.cgi');
    //   const element = await page.getByText('getahead').nth(3);
    //   await element.scrollIntoViewIfNeeded();

    //   await page.waitForTimeout(2000);
    //   await page.locator('#login1').scrollIntoViewIfNeeded();
}

mouseBaseExample();