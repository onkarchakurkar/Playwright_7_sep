
import{test, expect} from "@playwright/test";
import { request } from "https";

test("Get API 2", async ({request})=>{
    const response = await request.get("https://restful-booker.herokuapp.com/booking");
      
    expect(response.status()).toBe(200);

    const  responseBody = await response.json();

    console.log("responseBody", responseBody);

    await expect(responseBody[0].bookingid).toBe(2);
   
})

test("Get API single user respose", async ({request})=>{
 const response = await request.get("https://restful-booker.herokuapp.com/booking/1");
 
 await expect(response.status()).toBe(200);
 const responseBody = await response.json();
 console.log("responseBody", responseBody);
 await expect(response.status()).toBe(200);
 await expect(response.ok()).toBeTruthy();
 const resoposeBody = await response.json();
 await expect(resoposeBody[0].bookingid).toBe(1);

})

test("Get API query parameter respose", async ({request})=>{
  //const url = "https://reqres.in/api/users?page=2";
  //this is query parameter we directly not put in url we can use query parameter in request.get method as second parameter

  const url = "https://reqres.in/api/users";
  const headers = {Accept: "application/json"}
  const params = {page:2}; 

  const response =await request.get(url,{
    headers,
    params
  });

  await expect(response.status()).toBe(200);
  await expect(response.ok()).toBeTruthy();
  const resoposeBody = await response.json();
  console.log("response body",  resoposeBody);
  await expect(resoposeBody.data[0].first_name).toBe("Michael");
  await expect(resoposeBody.data[0].last_name).toBe("Lawson");
})  