const{test,expect}=require('@playwright/test');
test('Client Test',async({page})=>{
page.goto("https://rahulshettyacademy.com/client/#/auth/login");
const email="anshika@gmail.com";
const product=page.locator(".card-body");
const productName="ZARA COAT 3";
await page.locator("#userEmail").fill("anshika@gmail.com");
await page.locator("#userPassword").fill("Iamking@000");
await page.locator("#login").click();
   //await page.waitForLoadState('networkidle');
await page.locator(".card-body b").first().waitFor();
const titles=await page.locator(".card-body b").allTextContents();
console.log(titles);
const count=await product.count();
for(let i=0;i<count;i++)
{

    if(await product.nth(i).locator("b").textContent() === productName)

{
await product.nth(i).locator("text= Add To Cart").click();
break;

}
}
await page.locator("[routerlink*='cart']").click();
await page.locator("div li").first().waitFor();
const bool=await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
expect(bool).toBeTruthy();
await page.locator("[type*='button']").last().click();
await page.locator("[placeholder*='Select']").pressSequentially("ind");
const dropdown=await page.locator("[class*='ta-results']");
await dropdown.waitFor();
const optionCount=await dropdown.locator("button").count();
for(let i=0;i<optionCount;i++){
    const text=await dropdown.locator("button").nth(i).textContent();
    if(text === " India"){
        await dropdown.locator("button").nth(i).click();
        break;
    }
}
await expect(page.locator(".user__name  [type='text']").first()).toHaveText(email);
await page.locator(".action__submit ").click();
await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
const orderId=await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
console.log(orderId);
await page.locator("button[routerlink*='myorders']").click();
await page.locator("tbody");
const row=await page.locator("tbody tr");
for(let i=0;i<await row.count();i++){
   const rowOrderId = await row.nth(i).locator("th").textContent();
   if(orderId.includes(rowOrderId)){
    await row.nth(i).locator("button").first().click();
    break;
   }
  const finalorderid=await page.locator(".col-text").textContent();
  except(orderId.includes(finalorderid)).tobeTruthy();

}
});