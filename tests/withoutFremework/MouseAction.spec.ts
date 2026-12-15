import{test, chromium} from "@playwright/test";

test("mouseAction", async({})=>{
  let browser = await chromium.launch({
    headless:false
  });

  let context = await browser.newContext();

  let page = await context.newPage();

  await page.goto("https://www.flipkart.com/");
  await page.waitForTimeout(2000);
  await page.getByText("✕").click();
  await page.waitForTimeout(2000);
  await page.getByText("Login").nth(1).hover();
  await page.waitForTimeout(2000);
})