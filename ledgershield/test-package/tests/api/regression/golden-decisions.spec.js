const { test, expect } = require('@playwright/test');

/**
 * Regression guards for known LedgerShield control outcomes (golden fixtures).
 */
test.describe('API regression @regression', () => {
  const expectedDecisions = {
    PAY000001: 'RELEASE_CANDIDATE',
    PAY000002: 'MANUAL_REVIEW',
    PAY000003: 'HELD',
    PAY000004: 'REPAIR_REQUIRED',
    PAY000005: 'REJECTED',
    PAY000006: 'MANUAL_REVIEW',
  };

  for (const [paymentId, decision] of Object.entries(expectedDecisions)) {
    test(`golden decision remains stable for ${paymentId}`, async ({ request }) => {
      const response = await request.get(`/api/payments/${paymentId}`);
      await expect(response).toBeOK();
      const body = await response.json();
      expect(body.decision).toBe(decision);
    });
  }

  test('APR-001 still present on same-user approval fixture', async ({ request }) => {
    const response = await request.get('/api/payments/PAY000005');
    await expect(response).toBeOK();
    const body = await response.json();
    expect(body.reasonCodes).toContain('APR-001');
    expect(body.maker).toBe(body.checker);
  });

  test('audit chain still starts from zero digest', async ({ request }) => {
    const response = await request.get('/api/audit');
    await expect(response).toBeOK();
    const body = await response.json();
    expect(body.events[0].previousDigest).toBe(
      '0000000000000000000000000000000000000000000000000000000000000000',
    );
    expect(body.events[1].previousDigest).toBe(body.events[0].currentDigest);
  });

  test('canonical integer leading-zero still rejected', async ({ request }) => {
    const response = await request.post('/api/evaluate', {
      data: {
        paymentId: 'PAY_ZERO_PAD',
        amountMinor: '01',
        currency: 'USD',
      },
    });
    expect(response.status()).toBe(400);
    const body = await response.json();
    expect(body.error).toBe('VAL-002');
  });
});
