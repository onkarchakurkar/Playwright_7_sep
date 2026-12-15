
import{test,expect,request} from "@playwright/test";

let token:string;
test.beforeEach(async ({request})=>{
   const url = "https://restful-booker.herokuapp.com/auth";
   const headers = {Accept:"application/json",
   }
   const body ={
    username : "admin",
    password : "password123"
   }
   
   const response = await request.post(url, {
    headers,
    data:body
   });
   const responseBody = await response.json();
   console.log("responseBody", responseBody);
   token = responseBody.token;
})


test("patch API", async({request})=>{
   
    const response2 = await request.get("https://restful-booker.herokuapp.com/booking");
    const result = await response2.json();
    const bookingid = result[1].bookingid

    const URL = `https://restful-booker.herokuapp.com/booking/${bookingid}`;
    const headers = {
        Accept:"application/json",
        Cookie:`token=${token}`
    }
    const body = {
    firstname : "omkar",
    lastname : "kulkarni",
    }

    const response = await request.patch(URL,{
        headers,
        data:body
    })
    
    await expect(response.status()).toBe(200);
    const responseBody = await response.json();
    console.log(responseBody);
    await expect(responseBody.firstname).toBe("omkar");
    await expect(responseBody.lastname).toBe("kulkarni");
})