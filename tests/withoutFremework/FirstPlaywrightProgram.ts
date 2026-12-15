
import { Browser, BrowserContext, chromium, firefox, Page, webkit } from "@playwright/test";

    //1. Browser : Browser is a top level object that represent a running browser imnstance such as chrome, firefix, webkit
    //2. BrowserContext : Is an isolated browser session inside a browser
    //3. Page : In a playwright page is represent a single browser tab or web page where your automation actions are performed.

async function firstProgramForPlaywright() {

    //browser
    let browser : Browser = await webkit.launch({
        headless : false
    });

    //BrowserContext
    let context : BrowserContext = await browser.newContext();

    //page
    let page : Page = await browser.newPage();

    await page.goto('https://www.peoplenexusai.com/');

    page.close();
    context.close();
    browser.close();

}

firstProgramForPlaywright();