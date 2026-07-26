# Data Schemas (summary)

Full field definitions: `PRD-GOOGLE-AI-STUDIO.md` §8.  
Authoritative instances: `SAMPLE-DATA.json`.

| Entity | Key fields |
|---|---|
| Payment | paymentId, amountMinor(string), currency, decision, reasonCodes[], fraudScore, watchlistMatch, liquidityOk, maker, checker |
| FraudExplanation | fraudScore, band, factors[{factorId,label,rawValue,weight,contribution,capped}] |
| WatchlistReview | matchClass, subjectName, listEntryId, evidence[], decisionImpact |
| MonitoringAlert | alertId, ruleId, category, message, evidence[] |
| LiquidityExposure | availableMinor, requiredMinor, dailyLimitMinor, institution*Minor, liquidityOk, exposureOk |
| ApprovalException | sameActor, missingApproval, afterCutoff, replayDetected |
| Reconciliation | currencySpecific=true, totals[CCY].* |
| AuditEvent | eventId, previousDigest, currentDigest |

**Money rule:** canonical integer strings only — `^(0|-[1-9][0-9]*|[1-9][0-9]*)$`
