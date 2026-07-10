# Login Module Test Plan

## Objective
Validate the TutorialsNinja Login module using a structured black-box testing approach across valid, invalid, navigation, usability and session-related scenarios.

## Scope
- Login page navigation
- Valid and invalid credentials
- Forgotten Password navigation
- Keyboard submission
- Placeholder and password masking checks
- Browser Back behaviour after login/logout
- Failed-attempt handling
- Password-change and session observations
- New Customer navigation to registration

## Environment
- Application: TutorialsNinja demo eCommerce application
- Module: Login
- Primary source browser: Microsoft Edge
- Automation browser: Chromium
- Tester: Alex Fatogun

## Entry criteria
- The demo application is accessible.
- Required test data is available.
- A dedicated test account is supplied through environment variables for authenticated scenarios.

## Exit criteria
- Planned tests have a recorded status.
- Evidence is linked where available.
- Missing or blocked evidence is explicitly identified.
- Automation results are reviewed through the HTML report, screenshots, traces and videos.

## Risks and controls
| Risk | Control |
|---|---|
| Shared demo data changes | Generate unique registration data and isolate account credentials in `.env` |
| Session-timeout policy unavailable | Record as Not Run/Blocked rather than fabricating evidence |
| Public exposure of credentials | Use environment variables and redacted public screenshots |
| External site availability | Retain manual evidence and rerun automation when service is available |
