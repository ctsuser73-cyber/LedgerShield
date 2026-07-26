'use strict';

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { mergeDecisions, DECISION_PRECEDENCE } = require('../src/lib/decisions');
const { isCanonicalIntegerString } = require('../src/verification/contract');

describe('decision precedence', () => {
  it('keeps authoritative order', () => {
    assert.deepEqual(DECISION_PRECEDENCE, [
      'SYSTEM_OR_AUDIT_FAILURE',
      'REJECTED',
      'HELD',
      'REPAIR_REQUIRED',
      'MANUAL_REVIEW',
      'RELEASE_CANDIDATE',
    ]);
  });

  it('merges reject over hold', () => {
    assert.equal(mergeDecisions(['HELD', 'REJECTED']), 'REJECTED');
  });

  it('fails closed on unknown labels', () => {
    assert.throws(() => mergeDecisions(['APPROVED']));
  });
});

describe('canonical integer strings', () => {
  it('accepts contract forms', () => {
    for (const value of ['0', '1', '125000', '-99']) {
      assert.equal(isCanonicalIntegerString(value), true);
    }
  });

  it('rejects non-canonical forms', () => {
    for (const value of ['01', '-0', '1.0', '', 1]) {
      assert.equal(isCanonicalIntegerString(value), false);
    }
  });
});
