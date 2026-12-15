import test, { chromium } from "@playwright/test";
import { expect } from "@playwright/test";

test("launch browser", async ({}) => {
  let browser = await chromium.launch({
    headless:false
  });

  let context = await browser.newContext();

  let page = await context.newPage(); 
  await page.waitForTimeout(2000);
  await page.goto('https://www.peoplenexusai.com/');  
  await expect(page.getByAltText("PeopleNexusAI")).toBeVisible();
  await page.waitForTimeout(2000);

  await page.close();
  await context.close();
  await browser.close();

})