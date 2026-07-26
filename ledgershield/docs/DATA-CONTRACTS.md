# Data Contracts (Mission 2 draft stub)

**Status:** Stub — freeze in Mission 2 after ADR review.  
**Initial contractVersion:** `1.0`

## Cross-language rules (from workshop baseline)

- UTF-8 without BOM
- Canonical `\n` line endings
- One complete JSON object per line (NDJSON)
- Required `contractVersion` and `recordType`
- Lexicographically sorted object keys
- Compact separators; no insignificant whitespace
- Duplicate keys rejected
- JSON numbers and non-finite values prohibited in the contract
- Monetary amounts, scaled rates, large counts, and epochs as canonical decimal strings
- Canonical integer strings: `^(0|-[1-9][0-9]*|[1-9][0-9]*)$`
- Arrays retain defined business order; unordered collections sorted before serialization

## Example PAYMENT_INPUT

```json
{"amountMinor":"125000","channel":"CORPORATE_FILE","contractVersion":"1.0","creditorId":"PARTY0901","currency":"USD","debtorId":"PARTY0001","paymentId":"PAY000001","recordType":"PAYMENT_INPUT","valueEpochMs":"1710000000000"}
```

Maximum line size, full field catalog, and unknown-field policy will be locked with the participant archive / Mission 2 ADR.
