import { Browser, BrowserContext, chromium, firefox, Page, webkit } from "@playwright/test";

//DOM (Document Object Module)

//html (Hypertext Markup Language)
//css  (Cascading Style Sheet)
//javascript/typescript/react/angular


async function locatorExample() {
    let browser: Browser = await chromium.launch({
        headless: false
    });

    let context: BrowserContext = await browser.newContext();
    let page: Page = await context.newPage();


    //Id Locator (syantax : tagname[attrtibutename='attributevalue'])
    // await page.goto('https://mail.rediff.com/cgi-bin/login.cgi');
    //page.locator("input[id='login1']").fill("Gauri Deshmukh")
    // page.locator("#login1").fill("Gauri Deshmukh")

    //Class Locator
    //await page.goto('https://mail.rediff.com/cgi-bin/login.cgi');
    //page.locator("input[class='email-input']").fill("Gauri Deshmukh")
    //page.locator("input.email-input").fill("Gauri Deshmukh")

    //getByText()
    // await page.goto('https://mail.rediff.com/cgi-bin/login.cgi');
    // page.getByText('Forgot password?').click();

    //getByPlaceHolder()
    // await page.goto('https://www.letskodeit.com/practice');
    // page.getByPlaceholder('Enter Your Name').fill('Vaibhav Deshmukh');

    //getByTitle()
    //await page.goto('https://mail.rediff.com/cgi-bin/login.cgi');
    // const frame = page.frame({
    //     url: 'https://c51e4ff3f7e67a0f7d1cb0268a66367e.safeframe.googlesyndication.com/safeframe/1-0-45/html/container.html'
    // });
    //page.getByTitle('3rd party ad content').click();

    // page.close();
    // context.close();
    // browser.close();

    //nth locator
    // await page.goto('https://www.letskodeit.com/practice');
    // page.locator('input.inputs').fill('Vaibhav Deshmukh');

    //first locator
    // await page.goto('https://www.letskodeit.com/practice');
    // page.locator('input.inputs').first().fill('Vaibhav Deshmukh');

    //last locator
    // await page.goto('https://www.letskodeit.com/practice');
    // page.locator('input.inputs').last().fill('Vaibhav Deshmukh');

    //hasText : Find element that contain specific text
    // await page.goto('https://www.letskodeit.com/practice');
    // page.locator("button:has-text('Open Window')").click();

    //and : combile multiple locator together
    // await page.goto('https://www.letskodeit.com/practice');
    // page.locator("button:has-text('Open Window')").and(page.locator('#openwindow')).click();

    //or : combile multiple locator together
    // await page.goto('https://www.letskodeit.com/practice');
    // page.locator("button:has-text('Open Window')").or(page.locator('#openwindow')).click();

    //xpath locator
    //Type of xpath
    //1. Absolute xpath
    //2. Relative xpath

    //1. Absolute xpath
    //Direct way to find an element
    //It is always start with "/"

    // await page.goto('https://mail.rediff.com/cgi-bin/login.cgi');
    // page.locator("/html/body/div[1]/div[1]/div/div[2]/div[3]/form/div[1]/div/input").fill("Tanweer Hasan");


    //Relative xpath
    //relative xpath always start from middle of html DOM structure
    //Relative xpath always start with "//"
    //Syantx of relative xpath is //tagname[@attribute_name = 'attribute_value']

    //Basic of relative xpath
    // await page.goto('https://mail.rediff.com/cgi-bin/login.cgi');
    // page.locator("//input[@id='login1']").fill("Tanweer Hasan");

    //text() function
    //     await page.goto('https://mail.rediff.com/cgi-bin/login.cgi');
    // page.locator("//a[text()='Forgot password?']").click();

    //and, or locator
    //input[@id='login1' and @class='email-input']
    //input[@id='login' or @class='email-input']

    //starts-with()
    // await page.goto('https://mail.rediff.com/cgi-bin/login.cgi');
    // page.locator("//a[starts-with(text(),'Get a new')]").click();
    //input[starts-with(@id,'pass')]

    //contains()
    // await page.goto('https://mail.rediff.com/cgi-bin/login.cgi');
    // page.locator("//a[contains(text(),'a new')]").click();
    //input[contains(@id,'word')]


    //Xpath axes
    //1. following : Fetch the all webelemnt from current node
    //input[@id='password']//following::img

    //ancestor : fetch the parent or grandparent webelemnts from current node
     //input[@id='password']//ancestor::div

     //child : Fetch the child elemnt from current node
     //(//div[@class='email-input-container'])[2]//child::input

     //following-sibling : fetch the brother's and sister from current node
     //div[@class='login-box']//following-sibling::div

     //parent : fetch the parent node of current element
     //(//div[@class='email-input-container'])[1]//parent::div

     //decendent : Fetch the child/grand-child of all elements from current node 
     //div[@class='login-box']//descendant::input
}

locatorExample();