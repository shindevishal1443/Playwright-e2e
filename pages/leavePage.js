export class LeavePage{

constructor(page){
this.page = page;
}

async navigateToAssignLeave(){

await this.page.locator('span:has-text("Leave")').click();
await this.page.locator('a:has-text("Assign Leave")').click();

}

async assignLeave(employee){

await this.page.locator('input[placeholder="Type for hints..."]').fill(employee);

await this.page.locator('button:has-text("Assign")').click();

}

}