const { test, expect } = require('@playwright/test');

test.describe('API negative @negative', () => {
  test('unknown payment returns 404', async ({ request }) => {
    const response = await request.get('/api/payments/PAY_DOES_NOT_EXIST');
    expect(response.status()).toBe(404);
    const body = await response.json();
    expect(body.error).toBe('PAYMENT_NOT_FOUND');
  });

  test('empty evaluate body returns 400', async ({ request }) => {
    const response = await request.post('/api/evaluate', {
      headers: { 'Content-Type': 'application/json' },
      data: '',
    });
    expect(response.status()).toBe(400);
  });

  test('malformed JSON returns INVALID_JSON', async ({ request }) => {
    const response = await request.post('/api/evaluate', {
      headers: { 'Content-Type': 'application/json' },
      // Raw buffer avoids Playwright JSON-serializing the payload into a JSON string.
      data: Buffer.from('{not-json', 'utf8'),
    });
    expect(response.status()).toBe(400);
    const body = await response.json();
    expect(body.error).toBe('INVALID_JSON');
  });

  test('numeric amountMinor is rejected', async ({ request }) => {
    const response = await request.post('/api/evaluate', {
      data: {
        paymentId: 'PAY_BAD_AMT',
        amountMinor: 1000,
        currency: 'USD',
      },
    });
    expect(response.status()).toBe(400);
    const body = await response.json();
    expect(body.error).toBe('VAL-002');
    expect(body.decision).toBe('REPAIR_REQUIRED');
  });

  test('unsupported currency returns REPAIR_REQUIRED', async ({ request }) => {
    const response = await request.post('/api/evaluate', {
      data: {
        paymentId: 'PAY_BAD_CCY',
        amountMinor: '1000',
        currency: 'XYZ',
      },
    });
    expect(response.status()).toBe(422);
    const body = await response.json();
    expect(body.error).toBe('VAL-002');
    expect(body.decision).toBe('REPAIR_REQUIRED');
  });

  test('maker-checker same actor is REJECTED', async ({ request }) => {
    const response = await request.post('/api/evaluate', {
      data: {
        paymentId: 'PAY_SOD',
        amountMinor: '1000',
        currency: 'USD',
        maker: 'USER_SAME',
        checker: 'USER_SAME',
      },
    });
    expect(response.status()).toBe(422);
    const body = await response.json();
    expect(body.error).toBe('APR-001');
    expect(body.decision).toBe('REJECTED');
  });

  test('unsupported contract version is rejected', async ({ request }) => {
    const response = await request.post('/api/evaluate', {
      data: {
        contractVersion: '9.9',
        paymentId: 'PAY_VER',
        amountMinor: '1000',
        currency: 'USD',
      },
    });
    expect(response.status()).toBe(400);
    const body = await response.json();
    expect(body.error).toBe('UNSUPPORTED_CONTRACT_VERSION');
  });

  test('path traversal style payment id is rejected', async ({ request }) => {
    const response = await request.get('/api/payments/../secret');
    expect([400, 404]).toContain(response.status());
  });
});
