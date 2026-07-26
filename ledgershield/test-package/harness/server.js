'use strict';

/**
 * LedgerShield Test Harness
 * Local UI + JSON API for Playwright suites.
 * Synthetic data only — not the offline assessed finance engine.
 */

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { URL } = require('node:url');

const PORT = Number(process.env.PORT || 4173);
const HOST = process.env.HOST || '127.0.0.1';
const ROOT = __dirname;
const PUBLIC_DIR = path.join(ROOT, 'public');
const DATA_PATH = path.join(ROOT, 'data', 'golden.json');

const golden = JSON.parse(fs.readFileSync(DATA_PATH, 'utf8'));

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
};

function sendJson(res, status, body) {
  const payload = JSON.stringify(body);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-LedgerShield-Synthetic': 'true',
  });
  res.end(payload);
}

function sendText(res, status, text, contentType = 'text/plain; charset=utf-8') {
  res.writeHead(status, { 'Content-Type': contentType, 'Cache-Control': 'no-store' });
  res.end(text);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    const max = 64 * 1024;
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > max) {
        reject(Object.assign(new Error('payload too large'), { statusCode: 413 }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

function serveStatic(req, res, pathname) {
  let rel = pathname === '/' ? '/index.html' : pathname;
  rel = decodeURIComponent(rel);
  if (rel.includes('\0') || rel.includes('..')) {
    sendJson(res, 400, { error: 'INVALID_PATH', message: 'Path traversal rejected' });
    return;
  }
  const filePath = path.normalize(path.join(PUBLIC_DIR, rel));
  if (!filePath.startsWith(PUBLIC_DIR)) {
    sendJson(res, 400, { error: 'INVALID_PATH', message: 'Path traversal rejected' });
    return;
  }
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    sendJson(res, 404, { error: 'NOT_FOUND', message: `No static resource: ${pathname}` });
    return;
  }
  const ext = path.extname(filePath).toLowerCase();
  const type = MIME[ext] || 'application/octet-stream';
  res.writeHead(200, { 'Content-Type': type, 'Cache-Control': 'no-store' });
  fs.createReadStream(filePath).pipe(res);
}

async function handleApi(req, res, url) {
  const { pathname, searchParams } = url;

  if (req.method === 'GET' && pathname === '/api/health') {
    return sendJson(res, 200, {
      status: 'ok',
      product: 'LedgerShield',
      synthetic: true,
      contractVersion: golden.meta.contractVersion,
    });
  }

  if (req.method === 'GET' && pathname === '/api/summary') {
    return sendJson(res, 200, {
      meta: golden.meta,
      summary: golden.summary,
    });
  }

  if (req.method === 'GET' && pathname === '/api/payments') {
    let items = golden.payments.slice();
    const decision = searchParams.get('decision');
    if (decision) {
      items = items.filter((p) => p.decision === decision);
    }
    return sendJson(res, 200, { count: items.length, items });
  }

  if (req.method === 'GET' && pathname.startsWith('/api/payments/')) {
    const id = pathname.slice('/api/payments/'.length);
    if (!id || id.includes('/') || id.includes('..')) {
      return sendJson(res, 400, { error: 'INVALID_PAYMENT_ID', message: 'Malformed payment id' });
    }
    const payment = golden.payments.find((p) => p.paymentId === id);
    if (!payment) {
      return sendJson(res, 404, { error: 'PAYMENT_NOT_FOUND', message: `Unknown paymentId: ${id}` });
    }
    return sendJson(res, 200, payment);
  }

  if (req.method === 'GET' && pathname === '/api/reconciliation') {
    return sendJson(res, 200, {
      currencySpecific: true,
      totals: golden.reconciliation,
    });
  }

  if (req.method === 'GET' && pathname === '/api/audit') {
    return sendJson(res, 200, { events: golden.audit });
  }

  if (req.method === 'POST' && pathname === '/api/evaluate') {
    let raw;
    try {
      raw = await readBody(req);
    } catch (err) {
      const status = err.statusCode || 400;
      return sendJson(res, status, { error: 'BAD_REQUEST', message: err.message });
    }
    if (!raw) {
      return sendJson(res, 400, { error: 'EMPTY_BODY', message: 'JSON body required' });
    }
    let body;
    try {
      body = JSON.parse(raw);
    } catch {
      return sendJson(res, 400, { error: 'INVALID_JSON', message: 'Malformed JSON' });
    }
    if (body.contractVersion && body.contractVersion !== golden.meta.contractVersion) {
      return sendJson(res, 400, {
        error: 'UNSUPPORTED_CONTRACT_VERSION',
        message: `Supported: ${golden.meta.contractVersion}`,
      });
    }
    if (!body.paymentId || !body.amountMinor || !body.currency) {
      return sendJson(res, 400, {
        error: 'VAL-001',
        decision: 'REPAIR_REQUIRED',
        message: 'Missing required field',
      });
    }
    if (typeof body.amountMinor === 'number') {
      return sendJson(res, 400, {
        error: 'VAL-002',
        decision: 'REPAIR_REQUIRED',
        message: 'amountMinor must be a canonical integer string',
      });
    }
    if (!/^(0|-[1-9][0-9]*|[1-9][0-9]*)$/.test(String(body.amountMinor))) {
      return sendJson(res, 400, {
        error: 'VAL-002',
        decision: 'REPAIR_REQUIRED',
        message: 'amountMinor is not a canonical integer string',
      });
    }
    if (body.currency === 'XYZ') {
      return sendJson(res, 422, {
        error: 'VAL-002',
        decision: 'REPAIR_REQUIRED',
        message: 'Unsupported currency',
      });
    }
    if (body.maker && body.checker && body.maker === body.checker) {
      return sendJson(res, 422, {
        error: 'APR-001',
        decision: 'REJECTED',
        message: 'Maker and checker must differ',
      });
    }
    return sendJson(res, 200, {
      paymentId: body.paymentId,
      decision: 'RELEASE_CANDIDATE',
      reasonCodes: ['OK-001'],
      amountMinor: body.amountMinor,
      currency: body.currency,
    });
  }

  return sendJson(res, 404, { error: 'NOT_FOUND', message: `No API route: ${pathname}` });
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url || '/', `http://${HOST}:${PORT}`);
    if (url.pathname.startsWith('/api/')) {
      await handleApi(req, res, url);
      return;
    }
    serveStatic(req, res, url.pathname);
  } catch (err) {
    sendJson(res, 500, { error: 'INTERNAL', message: String(err && err.message ? err.message : err) });
  }
});

server.listen(PORT, HOST, () => {
  process.stdout.write(`LedgerShield test harness listening on http://${HOST}:${PORT}\n`);
});
