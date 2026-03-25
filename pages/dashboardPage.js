import { expect } from '@playwright/test';

export class DashboardPage{

constructor(page){
this.page = page;
}

async validateDashboard(){

await expect(this.page).toHaveURL(/dashboard/);

await expect(this.page.locator('p.oxd-userdropdown-name')).toBeVisible();

}

async logout(){

await this.page.locator('.oxd-userdropdown-name').click();
await this.page.locator('a:has-text("Logout")').click();

}

async isAdminTabVisible(){

return await this.page.locator('span:has-text("Admin")').isVisible();

}

}