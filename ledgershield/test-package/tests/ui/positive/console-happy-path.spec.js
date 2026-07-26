const { test, expect } = require('@playwright/test');

test.describe('UI positive @positive', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('brand and synthetic disclaimer are visible on first load', async ({ page }) => {
    await expect(page.getByRole('heading', { level: 1, name: 'Executive risk overview' })).toBeVisible();
    await expect(page.locator('#brand-name')).toHaveText('LedgerShield');
    await expect(page.getByTestId('synthetic-disclaimer')).toContainText('Synthetic data only');
  });

  test('executive overview shows decision counts', async ({ page }) => {
    await expect(page.locator('#summary-stats')).toContainText('Total');
    await expect(page.locator('#summary-stats')).toContainText('6');
    await expect(page.locator('#summary-stats')).toContainText('Release candidate');
  });

  test('operations queue lists payments and opens detail', async ({ page }) => {
    await page.getByRole('button', { name: 'Operations queue' }).click();
    await expect(page.getByRole('heading', { name: 'Payment operations queue' })).toBeVisible();
    await expect(page.getByRole('cell', { name: 'PAY000001' })).toBeVisible();

    await page.getByRole('row', { name: /PAY000001/ }).click();
    await expect(page.getByRole('heading', { name: 'Payment detail' })).toBeVisible();
    await expect(page.getByTestId('detail-decision')).toContainText('RELEASE_CANDIDATE');
    await expect(page.getByTestId('detail-amount')).toHaveText('125000');
    await expect(page.getByTestId('detail-currency')).toHaveText('USD');
  });

  test('reconciliation view keeps currencies separate', async ({ page }) => {
    await page.getByRole('button', { name: 'Reconciliation' }).click();
    await expect(page.getByTestId('recon-USD')).toBeVisible();
    await expect(page.getByTestId('recon-EUR')).toBeVisible();
    await expect(page.getByTestId('recon-GBP')).toBeVisible();
    await expect(page.getByText('No cross-currency rollup')).toBeVisible();
  });

  test('audit timeline renders chained events', async ({ page }) => {
    await page.getByRole('button', { name: 'Audit timeline' }).click();
    await expect(page.getByText('AUD000001')).toBeVisible();
    await expect(page.getByText('AUD000002')).toBeVisible();
  });
});
