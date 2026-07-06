const {expect}=require('@playwright/test')
class LoginPage
{
    constructor(page){
        this.signinverify="//h2[text()='Sign In']";
        this.page=page
        this.username="#email1"
        this.password="#password1"
        this.signin="//button[text()='Sign in']"

    }
    async signverify(){
        await expect(this.page.locator(this.signinverify)).toBeVisible();
    }
    async loginToApplication(){
       await this.page.fill(this.username,"admin@email.com");
        await    this.page.fill(this.password,"admin@123");
          await      this.page.click(this.signin);
          
        
    }
}
module.exports=LoginPage;