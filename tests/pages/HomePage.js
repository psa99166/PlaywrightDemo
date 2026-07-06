const {expect}=require('@playwright/test')

class HomePage
{
    constructor(page){
        this.page=page
        this.menu="//img[@alt='menu']"
        this.Logout="//button[text()='Sign out']"
        this.manage="//span[text()='Manage']";

    }
    async verifyManage(){
        await expect(this.page.locator(this.manage)).toBeVisible();

    }
    async homeToApplication(){
      await  this.page.click(this.menu);
       await  this.page.click(this.Logout);
    }
}
module.exports=HomePage;