import { test, expect } from '@playwright/test';

const BASE = (process.env.SFP_BASE_URL || 'https://drvwgoy9mwmf4.cloudfront.net/').replace(/\/?$/, '/');

test('TC-0002-01: Increment Light vehicle count with + button', async ({ page }) => {
  // s2 How many vehicles
  await page.goto(`${BASE}?chrome=off&seed=fleet-10`);
  await expect(page.getByTestId('screen-s2')).toBeVisible();

  // Assert step 2
  await expect(page.locator('body')).toHaveAttribute('data-step', '2');

  // Verify initial Light count is 6 (from seed fleet-10: l=6)
  await expect(page.getByTestId('s2-input-class-rows-n-0')).toHaveValue('6');

  // Click the Light + button twice
  await page.getByTestId('s2-class-rows-inc-0').click();
  await page.getByTestId('s2-class-rows-inc-0').click();

  // Assert Light count incremented from 6 to 8
  await expect(page.getByTestId('s2-input-class-rows-n-0')).toHaveValue('8');

  // Assert total fleet count is 12 (8 Light + 3 Medium + 1 Heavy = 12)
  await expect(page.getByTestId('s2-count')).toHaveText('12');
});