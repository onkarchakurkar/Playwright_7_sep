import { test, Page, expect } from "@playwright/test";


test(`Verify normal test case`, async ({ page }) => {
    console.log("normal test case");
});

test(`Verify fail test case`, async ({ page }) => {
    console.log("fail test case");
    expect(true).toBe(false);
});


