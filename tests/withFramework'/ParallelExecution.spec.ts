import { test, Page, expect } from "@playwright/test";


test(`Verify Edso Services application`, async ({ page }) => {
    await page.goto('https://www.edso.in/');
    await page.waitForTimeout(2000);
});

test(`Verify Amazon application`, async ({ page }) => {
    await page.goto('https://www.amazon.in/');
    await page.waitForTimeout(2000);
});

test(`Verify Google `, async ({ page }) => {
    await page.goto('https://www.google.com/');
    await page.waitForTimeout(2000);
});

test(`Verify tsc application`, async ({ page }) => {
    await page.goto('https://www.tcs.com/');
    await page.waitForTimeout(2000);
});