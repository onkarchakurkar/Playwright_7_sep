import { test, expect } from '@playwright/test';

test('Handle single checkbox', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    // Locate checkbox
    const checkbox = page.locator('#sunday');

    // Select checkbox
    await checkbox.check();

    // Verify checkbox is selected
    await expect(checkbox).toBeChecked();

});

test('Handle multiple checkboxes', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    // Select multiple checkboxes
    await page.locator('#sunday').check();
    await page.locator('#monday').check();
    await page.locator('#tuesday').check();

    // Verify selected checkboxes
    await expect(page.locator('#sunday')).toBeChecked();
    await expect(page.locator('#monday')).toBeChecked();
    await expect(page.locator('#tuesday')).toBeChecked();

});

