
import{test,expect,request} from "@playwright/test"
import { receiveMessageOnPort } from "node:worker_threads"

let token :string


//we have to create tocken using post method
test.beforeEach(async ({request})=>{
    const url = "https://restful-booker.herokuapp.com/auth"
    const headers ={Acceot: "application/json"}
    const body = {
    "username" : "admin",
    "password" : "password123"
}

//call the url
const response = await request.post(url,{
headers,
data:body })

await expect(response.status()).toBe(200);
const responseBody = await response.json();
console.log("response body ", responseBody);
token = responseBody.token;
})


//put is use to update the data but for performing put we have to add token
test("Put API", async ({request})=>{
  
  const response2 = await request.get("https://restful-booker.herokuapp.com/booking");
  await expect(response2.status()).toBe(200);
  const result = await response2.json(); 
  const bookingId = result[0].bookingid

    //this url is hardcote if this data is deleted then out script will be
    const URL = `https://restful-booker.herokuapp.com/booking/${bookingId}`;
    const headers ={Accept: "application/json", Cookie:`token=${token}`}
    const body = {
    firstname : "omkar",
    lastname : "kulkarni",
    totalprice : 111,
    depositpaid : true,
    bookingdates : {
        checkin : "2018-01-01",
        checkout   : "2019-01-01"
    },
    additionalneeds : "Breakfast"
}

const response = await request.put(URL,{
    headers,
    data:body
})

await expect(response.status()).toBe(200);
const responseBody = await response.json();
console.log(responseBody)
})