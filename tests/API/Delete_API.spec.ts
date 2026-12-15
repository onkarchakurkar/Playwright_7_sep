
import{test,expect,request} from "@playwright/test";

let token:string;
//create token 
test.beforeEach(async({request})=>{
    //to create token post the credential
 const url = "https://restful-booker.herokuapp.com/auth";
 const headers = {Accept : "application/json"}
 const body ={
    username : "admin",
    password : "password123"
}
 
 const response = await request.post(url,{
    headers,
    data:body
 });
  await expect(response.status()).toBe(200);
  const responseBody = await response.json();
  console.log("response token ", responseBody);
  token = responseBody.token;

})



test("delet_API", async ({request})=>{

    const response2 = await request.get("https://restful-booker.herokuapp.com/booking");
    const result = await response2.json();
    console.log(result)
    const bookingId = result[2].bookingid

  const URL = `https://restful-booker.herokuapp.com/booking/${bookingId}`;
  const headers = {
    AccePt: "application/json",
    Cookie: `token=${token}`
  }

  const resoponse = await request.delete(URL,{
    headers
})
  await expect(resoponse.status()).toBe(201);
})
