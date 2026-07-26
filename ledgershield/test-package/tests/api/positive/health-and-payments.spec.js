const { test, expect } = require('@playwright/test');

test.describe('API positive @positive', () => {
  test('health endpoint reports synthetic ok', async ({ request }) => {
    const response = await request.get('/api/health');
    await expect(response).toBeOK();
    const body = await response.json();
    expect(body.status).toBe('ok');
    expect(body.synthetic).toBe(true);
    expect(body.contractVersion).toBe('1.0');
  });

  test('summary returns decision counts', async ({ request }) => {
    const response = await request.get('/api/summary');
    await expect(response).toBeOK();
    const body = await response.json();
    expect(body.summary.totalPayments).toBe(6);
    expect(body.summary.releaseCandidate).toBe(1);
    expect(body.meta.disclaimer).toContain('Synthetic');
  });

  test('payments list and detail for known RELEASE_CANDIDATE', async ({ request }) => {
    const list = await request.get('/api/payments?decision=RELEASE_CANDIDATE');
    await expect(list).toBeOK();
    const listed = await list.json();
    expect(listed.count).toBe(1);
    expect(listed.items[0].paymentId).toBe('PAY000001');

    const detail = await request.get('/api/payments/PAY000001');
    await expect(detail).toBeOK();
    const payment = await detail.json();
    expect(payment.decision).toBe('RELEASE_CANDIDATE');
    expect(payment.amountMinor).toBe('125000');
    expect(payment.currency).toBe('USD');
  });

  test('evaluate accepts valid canonical payment payload', async ({ request }) => {
    const response = await request.post('/api/evaluate', {
      data: {
        contractVersion: '1.0',
        paymentId: 'PAY999001',
        amountMinor: '1000',
        currency: 'USD',
        maker: 'USER_A',
        checker: 'USER_B',
      },
    });
    await expect(response).toBeOK();
    const body = await response.json();
    expect(body.decision).toBe('RELEASE_CANDIDATE');
    expect(body.reasonCodes).toContain('OK-001');
  });

  test('reconciliation is currency-specific', async ({ request }) => {
    const response = await request.get('/api/reconciliation');
    await expect(response).toBeOK();
    const body = await response.json();
    expect(body.currencySpecific).toBe(true);
    expect(body.totals.USD).toBeTruthy();
    expect(body.totals.EUR).toBeTruthy();
    expect(body.totals.GBP).toBeTruthy();
  });
});
