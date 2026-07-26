'use strict';

const { CONTRACT_VERSION } = require('../lib/decisions');

const CANONICAL_INT = /^(0|-[1-9][0-9]*|[1-9][0-9]*)$/;

function isCanonicalIntegerString(value) {
  return typeof value === 'string' && CANONICAL_INT.test(value);
}

function verifyContract() {
  if (CONTRACT_VERSION !== '1.0') {
    return { ok: false, message: 'unsupported contract version' };
  }
  const samples = ['0', '125000', '-1'];
  for (const sample of samples) {
    if (!isCanonicalIntegerString(sample)) {
      return { ok: false, message: `canonical integer rejected: ${sample}` };
    }
  }
  const rejected = ['01', '-0', '1.0', ''];
  for (const sample of rejected) {
    if (isCanonicalIntegerString(sample)) {
      return { ok: false, message: `non-canonical integer accepted: ${sample}` };
    }
  }
  return { ok: true, message: 'verify-contract: ok' };
}

module.exports = {
  verifyContract,
  isCanonicalIntegerString,
};
