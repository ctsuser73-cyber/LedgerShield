# Security Model (Mission 2 placeholder)

Threat modeling and control mappings are produced in Mission 2 / Mission 8.

Baseline prohibitions already enforced by repository checks:

- No production networking imports
- Path confinement under repository/run roots
- Argument-array process invocation
- Audit-chain failure stops processing (exit 7)
- CSV formula neutralization in exports
- Synthetic data only
