import { test, Page, expect,request } from "@playwright/test";


test(`Verify Post API for booking creation`, async ({ request }) => {

    const url = 'https://restful-booker.herokuapp.com/booking';
    const method = "POST";
    const headers = {
        Accept: 'application/json',
        ContentType: 'application/json'
    }
    const body = {
        firstname: "Onkar",
        lastname: "Sutar",
        totalprice: 111,
        depositpaid: true,
        bookingdates: {
            checkin: "2018-01-01",
            checkout: "2019-01-01"
        },
        additionalneeds: "Breakfast"
    }

    console.log("==================Request===========================");
    console.log(`Url              : `, url);
    console.log(`Method              : `, method);
    console.log(`headers              : `, headers);
    console.log(`body              : `, JSON.stringify(body));

    const response = await request.post(url, {
        headers,
        data: body
    });

    console.log("==================Response===========================");
    console.log(`status code              : `, response.status());
    console.log(`response                 : `, await response.json());

    expect(await response.ok()).toBeTruthy();
    const result = await response.json();

    expect(await result.booking.firstname).toBe("Onkar");
    expect(await result.bookingid).not.toBeNull();
});
