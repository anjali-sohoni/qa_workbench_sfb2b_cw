import { test, expect } from '@playwright/test';

const BASE = (process.env.SFP_BASE_URL || 'https://drvwgoy9mwmf4.cloudfront.net/').replace(/\/?$/, '/');

test('TC-0002-04: Boundary: Light vehicles at discount tier threshold (25)', async ({ page }) => {
  // s1 Landing
  await page.goto(`${BASE}?chrome=off`);
  await expect(page.getByTestId('screen-s1')).toBeVisible();

  // s1 -> s2
  await page.getByTestId('s1-next').click();
  await expect(page.getByTestId('screen-s2')).toBeVisible();
  await expect(page.locator('body')).toHaveAttribute('data-step', '2');

  // s2 How many: type 25 into Light vehicles input
  await page.getByTestId('s2-input-class-rows-n-0').fill('25');

  // Assert total count shows 25
  await expect(page.getByTestId('s2-count')).toHaveText('25');

  // Assert tier hint shows 5% discount is now available
  await expect(page.getByTestId('s2-tier-hint')).toContainText('5%');

  // Assert ladder row 0 shows the 5% tier as active with checkmark and correct label
  await expect(page.getByTestId('ladder-row-0')).toContainText('5% OFF');
  await expect(page.getByTestId('ladder-row-0')).toContainText('25');
  await expect(page.getByTestId('ladder-row-0')).toContainText('49');
});