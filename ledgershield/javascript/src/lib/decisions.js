'use strict';

const DECISION_PRECEDENCE = Object.freeze([
  'SYSTEM_OR_AUDIT_FAILURE',
  'REJECTED',
  'HELD',
  'REPAIR_REQUIRED',
  'MANUAL_REVIEW',
  'RELEASE_CANDIDATE',
]);

function mergeDecisions(outcomes) {
  if (!Array.isArray(outcomes) || outcomes.length === 0) {
    throw new Error('outcomes must be a non-empty array');
  }
  let best = null;
  let bestIdx = DECISION_PRECEDENCE.length;
  for (const outcome of outcomes) {
    const idx = DECISION_PRECEDENCE.indexOf(outcome);
    if (idx < 0) {
      throw new Error(`unknown decision outcome: ${outcome}`);
    }
    if (idx < bestIdx) {
      bestIdx = idx;
      best = outcome;
    }
  }
  return best;
}

module.exports = {
  DECISION_PRECEDENCE,
  mergeDecisions,
  CONTRACT_VERSION: '1.0',
};
