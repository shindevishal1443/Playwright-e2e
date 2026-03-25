export class PIMPage{

constructor(page){
this.page = page;
}

async navigateToAddEmployee(){

await this.page.locator('span:has-text("PIM")').click();
await this.page.locator('a:has-text("Add Employee")').click();

}

async addEmployee(first,last){

await this.page.locator('input[name="firstName"]').fill(first);
await this.page.locator('input[name="lastName"]').fill(last);

const empId = await this.page.locator('input[class*="employee-id"]').inputValue();

await this.page.locator('button[type="submit"]').click();

return empId;

}

}