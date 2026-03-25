import { test, expect } from '@playwright/test';
import data from '../test-data/loginData.json';

test.describe('Login Tests', () => {

test('Valid Login', async ({ page }) => {

await page.goto('https://opensource-demo.orangehrmlive.com');

await page.fill('input[name="username"]', data.valid.username);
await page.fill('input[name="password"]', data.valid.password);

await page.click('button[type="submit"]');

await expect(page).toHaveURL(/dashboard/);

});

test('Invalid Login', async ({ page }) => {

await page.goto('https://opensource-demo.orangehrmlive.com');

await page.fill('input[name="username"]', data.invalid.username);
await page.fill('input[name="password"]', data.invalid.password);

await page.click('button[type="submit"]');

await expect(page.locator('.oxd-alert-content-text')).toBeVisible();

});

});