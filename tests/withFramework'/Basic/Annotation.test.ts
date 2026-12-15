import { test, Page } from "@playwright/test";


test(`Verify new Edso Services application`, async ({ page }) => {
    console.log("Verify Edso Services application");
});

test(`Verify Edso Learn Test application `, async ({ page }) => {
    console.log("Verify Edso Learn Test application");
});

//test.skip() : used to skip a test execution
test.skip(`Verify test skip annotation`, async ({ page }) => {
    console.log("Verify test skip annotation ");
});

//test.only() : run only selected test
test.only(`Verify run only selected test`, async ({ page }) => {
    console.log("Verify run only selected test ");
});


//test.fail() : It marks test as a fail
test.fail(`Verify fail test case`, async ({ page }) => {
    console.log("Verify Verify fail test case");
});


//test.fixme() : Marks your test as broken and skip the execution
test.fixme(`Verify fixme test case`, async ({ page }) => {
    console.log("Verify fixme test case");
});


//test.slow() : Test slow annotation triple the dynamic timeout
test(`Verify slow annotation`, async ({ page }) => {
    test.slow();
    console.log("Verify slow annotation");
});