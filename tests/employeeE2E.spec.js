import { test, expect } from '../fixtures/baseTest';

test('Employee E2E Scenario', async ({ loginPage, dashboardPage, pimPage }) => {

await loginPage.navigate();

await loginPage.login('Admin','admin123');

await dashboardPage.validateDashboard();

await pimPage.navigateToAddEmployee();

const empId = await pimPage.addEmployee('Vishal','Shinde');

console.log("Employee ID:",empId);

await dashboardPage.logout();

});