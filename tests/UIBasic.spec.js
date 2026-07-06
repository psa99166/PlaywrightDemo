const{test,expect}=require('@playwright/test');
test('context Plawright Test',async({browser})=>{
  
   const context= await browser.newContext();
   const page=await context.newPage();
        const username=page.locator("#username");
   const signin=page.locator("#signInBtn");
   const cardLink= page.locator(".card-body a");

   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  

   console.log(await page.title());
  await  username.fill("rahulshetty");
   await page.locator("#password").fill("Learning@830$3mK2");
    await signin.click();
    await expect(page.locator("[style*='block']")).toContainText("Incorrect");
    await username.fill("");
    await username.fill("rahulshettyacademy");
    await signin.click();
    console.log(await cardLink.nth(0).textContent());
        console.log(await page.locator(".card-body a").last().textContent());
       console.log(await cardLink.allTextContents());


}); 
test('Page PlaywrightTest',async ({page})=>{
    await page.goto("https://google.com");
    console.log(await page.title());
    await expect(page).toHaveTitle("Google");

});
test('UI basic Test',async({page})=>{
       await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
       const document=page.locator("[href*=documents-request]");
        await page.locator("#username").fill("rahulshettyacademy");
           await page.locator("#password").fill("Learning@830$3mK2");
       // await page.locator("#signInBtn").click();
        const dropdown=page.locator("select.form-control");
        await dropdown.selectOption("Consultant");
        await page.locator(".radiotextsty").last().click();
       await page.locator("#okayBtn").click();
       await console.log( await page.locator(".radiotextsty").last().isChecked());
         await expect (page.locator(".radiotextsty").last()).toBeChecked();
         await page.locator("#terms").click();
         await expect(page.locator("#terms")).toBeChecked();
        await page.locator("#terms").uncheck();
         expect (await page.locator("#terms").isChecked()).toBeFalsy();
         await expect(document).toHaveAttribute("class","blinkingText");
        //await page.pause();

});
test('child window',async({browser})=>{
   const context =await browser.newContext();
   const page= await context.newPage();
           const username=page.locator("#username");
   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
   const documentlink= page.locator("[href*='request']");
  const [newPage]= await Promise.all ([context.waitForEvent('page'),
   documentlink.click()])

    const text=await newPage.locator(".red").textContent();
    const arrayText=text.split("@");
   const domain= arrayText[1].split(" ")[0];

   //console.log(domain);
   await page.locator("#username").fill(domain);
   console.log(await page.locator("#username").inputValue);
   //await page.pause();
});

