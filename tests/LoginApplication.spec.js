const {test,expect}= require('@playwright/test');
const LoginPage=require("./pages/LoginPage")
const HomePage=require("./pages/HomePage")

test('Login To Application',async({page})=>
{
    await page.goto("https://freelance-learn-automation.vercel.app/login");
   const loginpage= new LoginPage(page);
   await loginpage.loginToApplication("admin@email.com","admin@123");
   await loginpage.signverify();
   const homepage=new HomePage(page);
   await homepage.homeToApplication();
   await homepage.verifyManage();
});