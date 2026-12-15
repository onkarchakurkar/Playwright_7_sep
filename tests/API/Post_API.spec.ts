
import{test,expect} from "@playwright/test";

test("post API", async ({request})=>{
   
    const URL = "https://restful-booker.herokuapp.com/booking";
    const headers ={Acceot: "application/json"}
    const body = {
    firstname : "Omkar",
    lastname : "Chakurkar",
    totalprice : 111,
    depositpaid : true,
    bookingdates : {
        checkin : "2018-01-01",
        checkout   : "2019-01-01"
    },
    additionalneeds : "Breakfast"
}

    
    const response = await request.post(URL, {
        headers,
        data:body
    })

    await expect(response.status()).toBe(200);
    
    const responseBody = await response.json();
    console.log(responseBody);

    await expect.soft(responseBody.booking.depositpaid).toBe(true);
    await expect.soft(responseBody.booking.firstname).toBe("Omkar");
    await expect.soft(responseBody.booking.lastname).toBe("Chakurkar")
    await expect.soft(responseBody.booking.totalprice).toBe(111);

});