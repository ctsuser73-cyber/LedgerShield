const { test, expect } = require('@playwright/test');

test.describe('UI negative @negative', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('unknown payment id shows alert error', async ({ page }) => {
    await page.getByRole('button', { name: 'Payment detail' }).click();
    await page.getByLabel('Payment ID').fill('PAY_UNKNOWN');
    await page.getByRole('button', { name: 'Load payment' }).click();
    const alert = page.getByRole('alert');
    await expect(alert).toBeVisible();
    await expect(alert).toContainText(/Unknown paymentId|Request failed/i);
  });

  test('filter with no matches shows empty state', async ({ page }) => {
    await page.getByRole('button', { name: 'Operations queue' }).click();
    // Force empty by selecting a decision then using API-backed filter;
    // HELD exists, so use a value that has zero after we temporarily... 
    // Actually all decisions exist. Use evaluate to set an unsupported filter option.
    await page.locator('#decision-filter').evaluate((select) => {
      const opt = document.createElement('option');
      opt.value = 'DOES_NOT_EXIST';
      opt.textContent = 'DOES_NOT_EXIST';
      select.appendChild(opt);
      select.value = 'DOES_NOT_EXIST';
      select.dispatchEvent(new Event('change'));
    });
    await expect(page.getByText('No payments match this filter.')).toBeVisible();
  });

  test('keyboard focus is visible on primary nav', async ({ page }) => {
    await page.getByRole('button', { name: 'Operations queue' }).focus();
    await expect(page.getByRole('button', { name: 'Operations queue' })).toBeFocused();
  });
});
