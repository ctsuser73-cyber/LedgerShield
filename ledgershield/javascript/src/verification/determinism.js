'use strict';

const { createHash } = require('node:crypto');

function stableHash(values) {
  const payload = `${values.join('|')}\n`;
  return createHash('sha256').update(payload, 'utf8').digest('hex');
}

function verifyDeterminism(precedence) {
  const first = stableHash(precedence);
  const second = stableHash(precedence);
  if (first !== second) {
    return { ok: false, message: 'verify-determinism: hash mismatch' };
  }
  const expected = [
    'SYSTEM_OR_AUDIT_FAILURE',
    'REJECTED',
    'HELD',
    'REPAIR_REQUIRED',
    'MANUAL_REVIEW',
    'RELEASE_CANDIDATE',
  ];
  if (precedence.length !== expected.length) {
    return { ok: false, message: 'verify-determinism: unexpected precedence length' };
  }
  for (let i = 0; i < expected.length; i += 1) {
    if (precedence[i] !== expected[i]) {
      return { ok: false, message: `verify-determinism: index ${i} mismatch` };
    }
  }
  return { ok: true, message: `verify-determinism: ok digest=${first}` };
}

module.exports = {
  verifyDeterminism,
  stableHash,
};
