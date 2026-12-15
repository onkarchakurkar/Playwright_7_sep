
import {test, expect} from "@playwright/test";

test("automate WebPage", async ({page, context})=>{
  
  await page.goto("https://www.letskodeit.com/practice");
  await page.waitForLoadState();
  await expect(page).toHaveTitle("Practice Page");
  await expect(page).toHaveURL("https://www.letskodeit.com/practice");
  await expect(await page.getByText("Practice Page")).toBeVisible()
  await expect.soft(page).toHaveURL("https://www.letskodeit.com/practice");
  await expect.soft(await page.getByText("Practice Page")).toBeVisible()

  //checkbocx check
  const benz =  page.locator("#benzradio")
  const honda = page.locator("#hondaradio")
  await benz.check();
  await expect.soft(benz).toBeChecked();
  await expect.soft(honda).not.toBeChecked();


//check multiple checkbox
  const multiBenz = page.locator("#benzcheck");
  const multiBMW = page.locator("#bmwcheck");
  
  await multiBenz.check();
  await expect.soft(multiBenz).toBeChecked();
  await multiBMW.check();
  await expect.soft(multiBMW).toBeChecked();


//Switch Window Example
const [child] = await Promise.all([
    context.waitForEvent("page"),
    page.locator("#openwindow").click()
])

await child.waitForLoadState();
await expect(child).toHaveURL("https://www.letskodeit.com/courses");
//await expect(child).toHaveURL("https://www.letskodeit.com/courses");

await child.locator('select[name="categories"]').selectOption({label: "Sotfware Testing"})
//after selecting option it will automatically naviagte to new page how do handle this or muy approtch is correct
await child.waitForLoadState();
await expect.soft(child).toHaveURL("https://www.letskodeit.com/courses/category/software-testing");
await child.close();
await page.bringToFront();
await expect.soft(page).toHaveURL("https://www.letskodeit.com/practice");

//Switch Tab Example
const [tab] = await Promise.all([
   context.waitForEvent("page"),
   page.locator("#opentab").click()
])
await tab.waitForLoadState();
await expect.soft(tab).toHaveURL("https://www.letskodeit.com/courses");
await tab.getByText(" Selenium WebDriver Advanced").click();
await tab.waitForLoadState();
await expect.soft(tab).toHaveURL("https://www.letskodeit.com/courses/selenium-webdriver-advanced");
//await expect(await page.getByRole("heading", { name: "Selenium WebDriver Advanced" })).toBeVisible();
await tab.close();
await page.bringToFront();
await expect.soft(page).toHaveURL("https://www.letskodeit.com/practice");



})