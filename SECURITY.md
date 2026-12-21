# Security Policy

Focus Island is an experimental portfolio application, not a production authentication or payment service.

## Supported versions

Security fixes target the current source on `main`; older APKs are not guaranteed to include them.

## Before deployment

- Keep real credentials out of Git; use environment variables and rotate any previously exposed credentials.
- Configure exact HTTPS browser origins with `CORS_ALLOWED_ORIGINS` in production.
- CORS is not authentication. Native clients and webhooks can make requests without an Origin header.
- Leave `ENABLE_PAYMENTS=false` until payment authorization, session ownership, persistent state, callback verification and abuse controls are independently reviewed.
- Development OTP is disabled by default, unavailable in production, and does not send email. The mobile account implementation is a local demonstration and must not be treated as server-backed authentication.

## Reporting

Report suspected security problems privately using GitHub private vulnerability reporting if enabled, or contact the repository owner through the profile contact links. Do not publish live credentials or personal information in issues.
