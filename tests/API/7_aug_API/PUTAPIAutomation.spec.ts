import { test, Page, expect, request } from "@playwright/test";

let token: string;

test.beforeEach(async ({ request }) => {
    const url = 'https://restful-booker.herokuapp.com/auth';
    const method = "POST";
    const headers = {
        Accept: 'application/json',
        ContentType: 'application/json'
    }

    const body = {
        username: "admin",
        password: "password123"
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
    token = result.token;
})


test(`Verify PUT API for booking updation`, async ({ request }) => {

    const response2 = await request.get("https://restful-booker.herokuapp.com/booking");
    expect(await response2.ok()).toBeTruthy();
    const result2 = await response2.json();
    const bookingId = result2[0].bookingid;

    const url = `https://restful-booker.herokuapp.com/booking/${bookingId}`;
    const method = "POST";
    const headers = {
        Accept: 'application/json',
        ContentType: 'application/json',
        Cookie: `token=${token}`
    }
    const body = {
        firstname: "Umesh",
        lastname: "Jawarkar",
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

    const response = await request.put(url, {
        headers,
        data: body
    });

    console.log("==================Response===========================");
    console.log(`status code              : `, response.status());
    console.log(`response                 : `, await response.json());

    expect(await response.ok()).toBeTruthy();
    const result = await response.json();

    expect(await result.firstname).toBe("Umesh");
    expect(await result.lastname).toBe("Jawarkar");
});



test(`Verify DELETE API for booking`, async ({ request }) => {
    let url = "https://restful-booker.herokuapp.com/booking/";

    const response2 = await request.get(url);
    expect(await response2.ok()).toBeTruthy();
    const result2 = await response2.json();
    const bookingId = result2[0].bookingid;


    const method = "DELETE";
    const headers = {
        Accept: 'application/json',
        ContentType: 'application/json',
        Cookie: `token=${token}`
    }

    console.log("==================Request===========================");
    console.log(`Url              : `, url + bookingId);
    console.log(`Method              : `, method);
    console.log(`headers              : `, headers);

    const response = await request.delete(url + bookingId, {
        headers,
    });

    console.log("==================Response===========================");
    console.log(`status code              : `, response.status());


    expect(await response.status()).toBe(201);
});



test(`Verify PATCH API for booking`, async ({ request }) => {
    let url = "https://restful-booker.herokuapp.com/booking/";

    const response2 = await request.get(url);
    expect(await response2.ok()).toBeTruthy();
    const result2 = await response2.json();
    const bookingId = result2[0].bookingid;


    const method = "PATCH";
    const headers = {
        Accept: 'application/json',
        ContentType: 'application/json',
        Cookie: `token=${token}`
    }

    const body = {
        firstname: "Umesh",
        lastname: "Jawarkar",
    }


    console.log("==================Request===========================");
    console.log(`Url              : `, url + bookingId);
    console.log(`Method              : `, method);
    console.log(`headers              : `, headers);
     console.log(`body              : `, JSON.stringify(body));

    const response = await request.patch(url + bookingId, {
        headers,
        data: body
    });

    console.log("==================Response===========================");
    console.log(`status code              : `, response.status());
    console.log(`response                 : `, await response.json());

    expect(await response.ok()).toBeTruthy();
    const result = await response.json();

    expect(await result.firstname).toBe("Umesh");
    expect(await result.lastname).toBe("Jawarkar");
});