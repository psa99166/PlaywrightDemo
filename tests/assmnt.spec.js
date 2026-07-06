const{test}=require('@playwright/test');
test('Registration Test',async({page})=>{
await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
await page.locator("//a[text()='Register here']").click();
await page.locator("#firstName").fill("Thousif");
await page.locator("#lastName").fill("vorvoi");
await page.locator("#userEmail").fill("tvorvoi@gmail.com");
await page.locator("#userMobile").fill("9019788391");
await page.locator("select[formcontrolname='occupation']").selectOption("2");
await page.locator("//input[@value='Male']").click();
await page.locator("#userPassword").fill("admin@123");
await page.locator("[class*='btn btn-block login-btn']").click();

});