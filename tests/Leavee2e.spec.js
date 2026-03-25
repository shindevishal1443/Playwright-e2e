import { test } from '@playwright/test';

test('Leave Assignment Flow', async ({ page }) => {

await page.goto('https://opensource-demo.orangehrmlive.com');

await page.fill('input[name="username"]','Admin');
await page.fill('input[name="password"]','admin123');

await page.click('button[type="submit"]');

await page.click('span:has-text("Leave")');

await page.click('a:has-text("Assign Leave")');

});