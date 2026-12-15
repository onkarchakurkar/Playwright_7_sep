import { test, Page } from "@playwright/test";


test(`Verify test case 1 @smoke`, async ({ page }) => {
    console.log("Test Case 1");
});

test(`Verify test case 2 @sanity`, async ({ page }) => {
    console.log("Test Case 2");
});

test(`Verify test case 3`, { tag: ['@smoke', '@regression'] }, async ({ page }) => {
    console.log("Test Case 3");
});

test(`Verify test case 4`, async ({ page }) => {
    console.log("Test Case 4");
});

test(`Verify test case 5`, async ({ page }) => {
    console.log("Test Case 5");
});


//test.describe()
//We can assign a tag to the entire group


test.describe(`Verify login functionality @hello`, () => {
    test(`Verify login with valid credentials`, async ({ page }) => {
        console.log("Verify login with valid credentials");
    });
    test(`Verify login with valid username and invalid password`, async ({ page }) => {
        console.log("Verify login with valid username and invalid password");
    });
    test(`Verify login with invalid username and valid password`, async ({ page }) => {
        console.log("Verify login with invalid username and valid password");
    });
    test(`Verify login with invalid username and invalid password`, async ({ page }) => {
        console.log("Verify login with invalid username and invalid password");
    });

})