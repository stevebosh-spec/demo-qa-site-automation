import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://demoqa.com/');
  await page.getByRole('link', { name: 'Forms' }).click();
  await page.getByRole('link', { name: 'Practice Form' }).click();
  await page.getByRole('button', { name: 'Choose File' }).setInputFiles('API example.jpg');
});