import { test, Page, expect } from "@playwright/test";


test(`test case 1`, async ({ page }) => {
    console.log("Test Case 1");
});

test(`test case 2`, async ({ page }) => {
    console.log("Test Case 2");
});

test.beforeEach(async()=>{
    console.log("beffore Each test case");
})

test.afterEach(async({page}, testInfo)=>{
    console.log("After every test case");
    console.log(testInfo.title);
    console.log(testInfo.status);
    console.log(testInfo.duration);
})

test.beforeAll(async()=>{
    console.log("Before All test case");
})
test.afterAll(async()=>{
    console.log("After All test case");
})