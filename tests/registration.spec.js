const { test, expect } = require('@playwright/test');


test('Register and login flow', async ({ page }) => {
  const uniqueId = Date.now();
  const email = `ramkumar${uniqueId}@xyz.com`;
  const password = 'Password@123';

  await test.step('Register new user', async () => {
    await page.goto('http://www.rahulshettyacademy.com/client/#/auth/login');
    await page.locator('.text-reset').click();
    await page.locator('#firstName').fill('Ram');
    await page.locator('[placeholder="Last Name"]').fill('Kumar');
    await page.locator('#userEmail').fill(email);
    await page.locator('#userMobile').fill('9876543210');
    await page.locator('#userPassword').fill(password);
    await page.locator('#confirmPassword').fill(password);
    await page.locator('[formcontrolname="required"]').click();
    await page.locator('[value="Register"]').click();
    await expect(page.locator('h1.headcolor')).toHaveText('Account Created Successfully');
  });

  await test.step('Login with same credentials', async () => {
    await page.goto('http://www.rahulshettyacademy.com/client/#/auth/login');
    await page.locator('#userEmail').fill(email);
    await page.locator('#userPassword').fill(password);
    await page.locator('#login').click();
    await expect(page.locator('.card-body b').first()).toHaveText('ZARA COAT 3');
  });
});
