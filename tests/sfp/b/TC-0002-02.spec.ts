import { test, expect } from '@playwright/test';

const BASE = (process.env.SFP_BASE_URL || 'https://drvwgoy9mwmf4.cloudfront.net/').replace(/\/?$/, '/');

test('TC-0002-02: Decrement Medium vehicle count with - button until zero', async ({ page }) => {
  // s2 How many vehicles
  await page.goto(`${BASE}?chrome=off&seed=fleet-10`);
  await expect(page.getByTestId('screen-s2')).toBeVisible();

  // Verify initial Medium count is 3 (seed fleet-10: l=6, m=3, h=1)
  await expect(page.getByTestId('s2-input-class-rows-n-1')).toHaveValue('3');

  // Click the Medium decrement button 3 times
  await page.getByTestId('s2-class-rows-dec-1').click();
  await expect(page.getByTestId('s2-input-class-rows-n-1')).toHaveValue('2');

  await page.getByTestId('s2-class-rows-dec-1').click();
  await expect(page.getByTestId('s2-input-class-rows-n-1')).toHaveValue('1');

  await page.getByTestId('s2-class-rows-dec-1').click();
  await expect(page.getByTestId('s2-input-class-rows-n-1')).toHaveValue('0');

  // Assert total count is 7 (6 Light + 0 Medium + 1 Heavy)
  await expect(page.getByTestId('s2-count')).toHaveText('7');
});