
import{test, expect} from "@playwright/test";

test("Get API multiple user respose", async ({request})=>{
  const url = "https://restful-booker.herokuapp.com/booking/2";

  // we  just write to print in console

  const method = "GET";
  const header = { Accept: "application/json"}
  console.log(" ========  request  ==========")
  console.log("method:",   method);
  console.log("url:",   url);
  console.log("header:",   header);

  const response =await request.get(url);

  console.log(" ========  response  ==========")
  console.log("status",   response.status());
  console.log("response body",  await response.json());

  await expect(response.status()).toBe(200);
  await expect(response.ok()).toBeTruthy();
  const resoposeBody = await response.json();
  //await expect(resoposeBody[0].bookingid).toBe(1);
})  

test("Get API single user respose", async ({request})=>{
  const url = "https://restful-booker.herokuapp.com/booking/1";

  // we  just write to print in console

  const method = "GET";
  const header = { Accept: "application/json"}
  console.log(" ========  request  ==========")
  console.log("method:",   method);
  console.log("url:",   url);
  console.log("header:",   header);

  const response =await request.get(url);

  console.log(" ========  response  ==========")
  console.log("status",   response.status());
  //console.log("response body",  await response.json());

  await expect(response.status()).toBe(200);
  await expect(response.ok()).toBeTruthy();
  const resoposeBody = await response.json();
  console.log("response body",  resoposeBody);
  await expect(resoposeBody.firstname).toBe("Eric");
})  

test("Get API query parameter respose", async ({request})=>{
  //const url = "https://reqres.in/api/users?page=2";
  //this is query parameter we directly not put in url we can use query parameter in request.get method as second parameter
  const url = "https://reqres.in/api/users?page=2";

  // we  just write to print in console

  const method = "GET";
  const headers = { Accept: "application/json"}
  const params ={page:2}
  console.log(" ========  request  ==========")
  console.log("method:",   method);
  console.log("url:",   url);
  console.log("headers:",   headers);

  const response =await request.get(url,{
    headers,
    params
  });

  console.log(" ========  response  ==========")
  console.log("status",   response.status());
  //console.log("response body",  await response.json());

  await expect(response.status()).toBe(200);
  await expect(response.ok()).toBeTruthy();
  const resoposeBody = await response.json();
  console.log("response body",  resoposeBody);
  await expect(resoposeBody.data[0].first_name).toBe("Michael");
  await expect(resoposeBody.data[0].last_name).toBe("Lawson");
})  