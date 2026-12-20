# Application Security Baseline

Security is part of the application design and delivery process. This document records the controls implemented in the MVP and the controls required before production use.

## Implemented baseline

- Next.js response headers disable framework disclosure, MIME sniffing, framing, and unnecessary browser capabilities.
- Production responses use HTTP Strict Transport Security (HSTS).
- Middleware generates a per-request nonce and a Content Security Policy (CSP). JavaScript does not use `unsafe-inline`.
- React renders user-provided text as text; do not introduce `dangerouslySetInnerHTML` for user content.
- Problem descriptions are length-limited in the UI. Any future API must independently validate and bound input on the server.
- No login is required for guest calculator discovery. Do not collect personal data unless a feature genuinely needs it.

## Required controls as features are added

### Input and calculation safety
- Validate every API payload on the server with Zod (or an equivalent schema).
- Enforce numeric ranges, finite values, maximum string lengths, and allowed enum values.
- Use deterministic, tested calculation functions. Never execute user-supplied expressions or generated code.
- Normalize and validate values before calculation; never trust browser validation alone.
- Return generic client errors and keep stack traces/internal details in server logs only.

### API and abuse protection
- Add per-route request size limits, timeouts, and rate limiting before exposing public APIs.
- Apply stricter limits to AI-backed endpoints and set provider spending limits.
- Do not expose API keys, database credentials, or signing secrets in client bundles. Use environment variables and deployment secret stores.
- Avoid logging raw problem descriptions or sensitive financial/health inputs by default.

### Authentication and account features
- Keep guest access independent from account creation.
- When authentication is introduced, use a maintained identity provider/library, secure HttpOnly/Secure/SameSite cookies, CSRF protections for state-changing requests, session rotation, and account recovery safeguards.
- Enforce authorization on the server for every user-owned resource. Never rely on hidden UI controls.

### Data and infrastructure
- Use HTTPS, least-privilege service credentials, encrypted backups, and managed secret storage.
- Define data retention and deletion behavior before storing user history.
- Keep dependencies patched; review security advisories and run dependency scanning in CI.
- Restrict CORS to explicitly required origins. Do not use wildcard origins with credentials.

## CSP notes

The nonce-based CSP is intended for Next.js App Router pages. When adding analytics, fonts, image hosts, AI providers, or other third-party services, update only the required CSP directives and document the reason. Do not broadly add `unsafe-eval` or `unsafe-inline` to `script-src`. Verify the policy against production browser console/network errors before release.

## Production readiness checklist

- [ ] CI build, type-check, lint, and tests pass.
- [ ] Dependency audit has no unreviewed high/critical findings.
- [ ] CSP and security headers verified in a deployed HTTPS environment.
- [ ] API validation, request limits, rate limiting, and safe error handling implemented.
- [ ] Secrets stored only in deployment secret storage.
- [ ] Privacy notice, retention, and deletion policy reviewed before storing user data.
- [ ] Authentication and authorization tested before enabling accounts.
- [ ] Backup and incident-response procedures documented.

A security header baseline is not a security certification. Review controls continuously as the attack surface changes.
