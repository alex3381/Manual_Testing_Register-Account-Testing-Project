# Login Test Execution Report

## Recorded manual execution baseline

| Metric | Count |
|---|---:|
| Designed test cases | 18 |
| Recorded Pass in source workbook | 6 |
| Recorded Fail | 0 |
| Recorded Not Run | 12 |
| Screenshot files currently available | 15 |
| Explicitly missing screenshots | 3 |

## Reconciliation note
The source workbook and screenshot folder are not fully synchronised. Several screenshots exist for cases still marked `Not Run` in the workbook. This public portfolio preserves the recorded execution status and tracks screenshot availability separately rather than converting evidence presence into a Pass result without a verified execution update.

## Missing evidence
- TC_LOGIN_015 — session persistence after browser close/reopen
- TC_LOGIN_017 — session timeout
- TC_LOGIN_018 — New Customer Continue navigation to Register Account

## Automation contribution
The Playwright suite adds repeatable coverage for login validation, navigation, placeholders, password masking and optional authenticated login/logout scenarios. Videos and screenshots are generated when the suite is run locally.
