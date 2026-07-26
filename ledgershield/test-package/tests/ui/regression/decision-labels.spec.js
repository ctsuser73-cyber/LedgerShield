const { test, expect } = require('@playwright/test');

test.describe('UI regression @regression', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('decision badges remain distinguishable in queue', async ({ page }) => {
    await page.getByRole('button', { name: 'Operations queue' }).click();
    for (const decision of [
      'RELEASE_CANDIDATE',
      'MANUAL_REVIEW',
      'HELD',
      'REPAIR_REQUIRED',
      'REJECTED',
    ]) {
      await expect(page.locator(`#payments-table .badge-${decision}`).first()).toBeVisible();
    }
  });

  test('held liquidity payment still surfaces LIQ-001', async ({ page }) => {
    await page.getByRole('button', { name: 'Payment detail' }).click();
    await page.getByLabel('Payment ID').fill('PAY000003');
    await page.getByRole('button', { name: 'Load payment' }).click();
    await expect(page.getByTestId('detail-decision')).toContainText('HELD');
    await expect(page.getByText('LIQ-001')).toBeVisible();
  });

  test('maker-checker violation fixture still rejected', async ({ page }) => {
    await page.getByRole('button', { name: 'Payment detail' }).click();
    await page.getByLabel('Payment ID').fill('PAY000005');
    await page.getByRole('button', { name: 'Load payment' }).click();
    await expect(page.getByTestId('detail-decision')).toContainText('REJECTED');
    await expect(page.getByText('APR-001')).toBeVisible();
  });

  test('filter RELEASE_CANDIDATE returns only golden release item', async ({ page }) => {
    await page.getByRole('button', { name: 'Operations queue' }).click();
    await page.getByLabel('Filter by decision').selectOption('RELEASE_CANDIDATE');
    const rows = page.locator('#payments-table tbody tr');
    await expect(rows).toHaveCount(1);
    await expect(rows.first()).toContainText('PAY000001');
  });
});
