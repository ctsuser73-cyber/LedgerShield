'use strict';

/**
 * LedgerShield CLI facade.
 * Mission 1 provides verify stubs used by test.ps1; full orchestration lands later.
 */

const { verifyContract } = require('./verification/contract');
const { verifyDeterminism } = require('./verification/determinism');
const { DECISION_PRECEDENCE } = require('./lib/decisions');

function printHelp() {
  const lines = [
    'LedgerShield CLI',
    'Usage: node javascript/src/cli.js <command>',
    '',
    'Commands:',
    '  verify-contract     Validate Mission 1 contract constants',
    '  verify-determinism  Validate deterministic precedence ordering',
    '  help                Show this help',
  ];
  process.stdout.write(`${lines.join('\n')}\n`);
}

function main(argv) {
  const command = argv[2] || 'help';
  switch (command) {
    case 'help':
    case '--help':
    case '-h':
      printHelp();
      return 0;
    case 'verify-contract': {
      const result = verifyContract();
      if (!result.ok) {
        process.stderr.write(`${result.message}\n`);
        return 4;
      }
      process.stdout.write(`${result.message}\n`);
      return 0;
    }
    case 'verify-determinism': {
      const result = verifyDeterminism(DECISION_PRECEDENCE);
      if (!result.ok) {
        process.stderr.write(`${result.message}\n`);
        return 9;
      }
      process.stdout.write(`${result.message}\n`);
      return 0;
    }
    default:
      process.stderr.write(`Invalid command: ${command}\n`);
      return 2;
  }
}

if (require.main === module) {
  process.exit(main(process.argv));
}

module.exports = { main };
