const { expect } = require('@playwright/test');
class ApiUtils
{
    constructor(apiContext,loginPayload)
    {
     this.apiContext=apiContext;
     this.loginPayload=loginPayload;
    }
    async getToken()
    {
          
          const loginResponse= await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
        {  
            data:this.loginPayload
        })
        expect(loginResponse.ok()).toBeTruthy();
        const loginresponsejson=await loginResponse.json();
        const token= loginresponsejson.token;
        console.log(token);
        return token;
    }
    async createOrder(orderPayload)
    {   
        let response={};
        response.token  =await this.getToken();
        const orderResponse=await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
{
    data:orderPayload,
    headers:{
        'Authorization': response.token ,
        'content-type':'application/json'
    }   
}); 
           const orderResponseJson=await orderResponse.json();
           console.log(orderResponseJson);
          const orderId=orderResponseJson.orders[0];
          response.orderId=orderId;
           return response;



    }
}
module.exports={ApiUtils};