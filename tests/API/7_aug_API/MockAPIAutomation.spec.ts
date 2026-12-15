import { test, Page, expect } from "@playwright/test";


test(`Verify Get Mock API with all students`, async ({ request }) => {

    const url = 'https://51912aeb-5a5d-414e-b181-fec61d4cf4a1.mock.pstmn.io/getStudents';
    const method = "GET";
    const headers = {
        Accept: 'application/json'
    }

    console.log("==================Request===========================");
    console.log(`Url              : `, url);
    console.log(`Method              : `, method);
    console.log(`headers              : `, headers);

    const response = await request.get(url);

    console.log("==================Response===========================");
    console.log(`status code              : `, response.status());
    console.log(`response              : `, await response.json());

    expect(await response.ok()).toBeTruthy();
    const result = await response.json();
});



test(`Verify Post Mock API with all students`, async ({ page }) => {


    // const url = 'https://51912aeb-5a5d-414e-b181-fec61d4cf4a1.mock.pstmn.io/getStudents';

    // const method = "POST";
    // const headers = {
    //     Accept: 'application/json'
    // }
    // const body = {
    //     name: "Tanweer",
    //     mono: 1234567890
    // }

    // console.log("==================Request===========================");
    // console.log(`Url              : `, url);
    // console.log(`Method              : `, method);
    // console.log(`headers              : `, headers);

    // const response = await request.post(url, {
    //     data:body});

    // console.log("==================Response===========================");
    // console.log(`status code              : `, response.status());
    // console.log(`response              : `, await response.json());

    // expect(await response.ok()).toBeTruthy();
    // const result = await response.json();


    await page.route('https://51912aeb-5a5d-414e-b181-fec61d4cf4a1.mock.pstmn.io/createStudents', async route => {
        await route.fulfill({
            status: 201,
            contentType: 'application/json',
            body: JSON.stringify({
                name: "Tanweer",
                mono: 1234567890
            })
        })
    });

    await page.goto('https://51912aeb-5a5d-414e-b181-fec61d4cf4a1.mock.pstmn.io/createStudents');

    await page.waitForTimeout(5000);
});