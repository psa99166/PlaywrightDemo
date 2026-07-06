const{test,expect,request}=require('@playwright/test');
const {ApiUtils}=require('./utils/ApiUtils');
let token;
let orderId;

const loginPayload={userEmail: "tvorvoi@gmail.com", userPassword: "Admin@123"};
const orderPayload={orders: [{country: "India", productOrderedId: "6960eac0c941646b7a8b3e68"}]}
let response;
test.beforeAll( async()=>{
  const apiContext = await request.newContext();
  const apiUtils = new ApiUtils(apiContext,loginPayload);
  response= await apiUtils.createOrder(orderPayload);

//order
});
test.beforeEach(()=>{


});

 
test('Place the order',async({page})=>{

    await page.addInitScript(value=>
 window.localStorage.setItem('token',value),response.token);
await page.goto("https://rahulshettyacademy.com/client");
const email="tvorvoi@gmail.com";
const product=page.locator(".card-body");
const productName="ZARA COAT 3";
await page.locator("button[routerlink*='myorders']").click();
await page.locator("tbody");
const row=await page.locator("tbody tr");
for(let i=0;i<await row.count();i++){
   const rowOrderId = await row.nth(i).locator("th").textContent();
   if(response.orderId.includes(rowOrderId)){
    await row.nth(i).locator("button").first().click();
    break;
   }
  const finalorderid=await page.locator(".col-text").textContent();
  expect(response.orderId.includes(finalorderid)).toBeTruthy();

}


});










