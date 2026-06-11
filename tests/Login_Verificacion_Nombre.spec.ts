import { test, expect } from '@playwright/test';

test('Login Verification', async ({ page }, testInfo) => {
  const baseUrl = process.env.LOGIN_URL || '';
  const username = process.env.LOGIN_USERNAME || '';
  const password = process.env.LOGIN_PASSWORD || '';

  if (!baseUrl || !username || !password) {
    throw new Error('Faltan variables de entorno: LOGIN_URL, LOGIN_USERNAME o LOGIN_PASSWORD');
  }

  const now = new Date();
  const timestamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}_${String(now.getHours()).padStart(2, '0')}-${String(now.getMinutes()).padStart(2, '0')}-${String(now.getSeconds()).padStart(2, '0')}`;

  await page.goto(baseUrl);
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill(username);
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill(password);

  await page.screenshot({
    path: testInfo.outputPath(`screenshots/login-before-signin-${timestamp}.png`),
    fullPage: true,
  });

  await Promise.all([
    page.waitForURL('**/#/landing'),
    page.getByRole('button', { name: 'Sign In', exact: true }).click(),
  ]);

  await expect(page.getByText('X-1FBO Today')).toBeVisible();

  await page.screenshot({
    path: testInfo.outputPath(`screenshots/login-after-signin-${timestamp}.png`),
    fullPage: true,
  });
});