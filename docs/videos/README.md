# Video evidence

Playwright records one video per automated workflow. After running the suite, execute:

```powershell
npm run collect:videos
```

The collection script creates:

- `01-register-happy-path.webm`
- `02-register-validation.webm`
- `03-login-happy-path.webm`
- `04-login-validation.webm`

The authenticated Login video is generated only when valid dedicated test credentials are supplied in `.env`.
