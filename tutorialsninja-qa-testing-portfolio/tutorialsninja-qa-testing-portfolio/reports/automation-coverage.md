# Automation Coverage

| Workflow | Manual coverage represented | Credential requirement | Evidence generated |
|---|---|---|---|
| Register happy path | TC_REG_001, TC_REG_002, TC_REG_010 | None | Screenshot + video + HTML report |
| Register validation | TC_REG_003–TC_REG_009 | Optional existing email for duplicate-email check | Multiple screenshots + video + HTML report |
| Login happy path/logout | TC_LOGIN_001, TC_LOGIN_007, TC_LOGIN_008, TC_LOGIN_016 | Dedicated test account | Screenshots + video + HTML report |
| Login validation/navigation | TC_LOGIN_002, TC_LOGIN_004, TC_LOGIN_006, TC_LOGIN_011, TC_LOGIN_018 | None | Multiple screenshots + video + HTML report |

Session persistence and session timeout are not automatically marked passed. They require a defined session policy and controlled observation period.
