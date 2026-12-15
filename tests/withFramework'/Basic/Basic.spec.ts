import { test, Page, expect } from "@playwright/test";


test(`Verify Edso Services application @smoke`, async ({ page }) => {
    await page.goto('https://www.edso.in/');
    await page.waitForTimeout(2000);
});

test(`Verify Edso learn application `, async ({ page }) => {
    await page.goto('https://www.edsolearn.com/');
    await page.waitForTimeout(2000);
});


test(`Verify peoplenexusai application `, async ({ page }) => {
    await page.goto('https://www.peoplenexusai.com/');
    await page.waitForTimeout(2000);
    expect(true).toBe(false);
});


test(`Verify application in debug mode`, async ({ page }) => {
await page.goto('https://www.letskodeit.com/practice');

    const textBox = await page.locator('#autosuggest').first();
    // await textBox.fill("Sudharam");
    await textBox.pressSequentially("Test Data")

    //Ctrl+A
    await textBox.click();
    await page.waitForTimeout(2000);
    await page.keyboard.press('Control+A');

    //Ctrl+C
    await page.keyboard.press('Control+C');

    //ctrol+V
    await page.waitForTimeout(2000);
    await page.getByPlaceholder('Enter Your Name').click();
    await page.keyboard.press('Control+V');

    //delete text
    await page.waitForTimeout(2000);
    await page.keyboard.press('Control+A');
    await page.waitForTimeout(2000);
    //await page.keyboard.press('Delete');
    await page.keyboard.press('Backspace');
});

