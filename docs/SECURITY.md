# Security Engineering Baseline

## Purpose and security posture

Security is a product requirement and must be considered during design, implementation, review, testing, and deployment. The goal is to reduce risk through secure defaults and layered controls. No implementation can be described as completely or permanently secure; controls must be verified and maintained.

The MVP should collect as little personal data as possible and should not require accounts for ordinary calculations.

## Security principles

- Secure by default: deny or reject unexpected input and behavior.
- Minimise data: do not collect or retain data that is not needed.
- Validate at trust boundaries: browser validation improves UX; server-side validation is authoritative.
- Least privilege: application, CI, deployment, and integration credentials receive only required permissions.
- Defence in depth: combine validation, output encoding, headers, rate limits, tests, monitoring, and dependency hygiene.
- Fail safely: errors must not expose stack traces, secrets, internal paths, prompts, or infrastructure details.

## MVP threat model

| Asset | Threat | Baseline mitigation |
|---|---|---|
| User-provided descriptions and calculator inputs | XSS, oversized payloads, malformed values, abuse | Length limits, schema validation, safe rendering, rate limiting |
| Calculator results | Incorrect or manipulated calculations | Pure deterministic functions, validated inputs, boundary tests |
| API routes | Abuse, injection, unexpected methods/content types | Server-side validation, method checks, request limits, safe errors |
| AI discovery integration | Prompt injection, data leakage, fabricated IDs/values, excessive spend | Treat user text and model output as untrusted; catalogue allowlist; output schema validation; no secrets in prompts; timeouts and quotas |
| Secrets and deployment credentials | Repository leakage or privilege escalation | Environment-based secret management, secret scanning, least privilege, rotation |
| Dependencies and build pipeline | Vulnerable or compromised packages/actions | Lockfile, dependency review, audit/scanning, pinned GitHub Actions |
| Future user accounts and saved calculations | Account takeover, CSRF, IDOR, privacy exposure | Defer until required; then use established auth, secure cookies, authorization checks, CSRF protections, retention controls |

## Secure implementation requirements

### Input and calculation validation
- Define schemas for every calculator input and API request.
- Validate on the server even when the same schema is used for client-side feedback.
- Enforce numeric ranges, finite numbers, string length limits, enum allowlists, and unit constraints.
- Reject NaN, Infinity, unexpected object shapes, and unreasonable values.
- Do not use eval, Function, dynamic code execution, or user-supplied formulas.
- Use deterministic, tested calculation functions; AI must never perform the authoritative calculation.
- Avoid floating-point assumptions for financial precision; define rounding and currency behavior explicitly.

### XSS and content handling
- Render user text as text, not HTML.
- Do not use React dangerouslySetInnerHTML for user input or untrusted AI output.
- If rich text is ever required, use a maintained sanitizer with a restrictive allowlist and test it.
- Treat AI-generated explanations as untrusted output and render them safely.

### API and abuse protection
- Validate HTTP method, content type, request body size, and schema.
- Apply per-IP and, where appropriate, per-session rate limits to expensive endpoints.
- Add request timeouts and concurrency/usage limits for external AI services.
- Return generic client errors; keep detailed diagnostics in access-controlled server logs.
- Do not expose internal exception messages or stack traces to clients.
- Use parameterised queries and a least-privilege database account if persistence is added.
- Configure CORS narrowly only when cross-origin access is genuinely required; do not use wildcard origins with credentials.

### Security headers and transport
- Serve production traffic over HTTPS.
- Configure a Content Security Policy (CSP) appropriate to the deployed Next.js application; start restrictive and add only required sources.
- Configure HSTS after HTTPS is confirmed across the relevant domain and subdomains.
- Set X-Content-Type-Options: nosniff, a restrictive Referrer-Policy, and frame-ancestors in CSP (or equivalent frame protection).
- Set an appropriate Permissions-Policy.
- Review headers against actual deployment and third-party assets; do not blindly copy a policy that breaks the application or weakens protection.

### Secrets and privacy
- Never commit API keys, passwords, private keys, tokens, certificates containing private keys, or production data.
- Commit only placeholder values in .env.example; keep real .env files ignored.
- Prefer managed deployment secrets and short-lived, scoped credentials.
- Do not log raw prompts, personal information, authentication material, or complete request bodies by default.
- Define retention and deletion behavior before introducing saved calculations or accounts.
- Do not send user data to an AI provider unless the feature requires it and the data handling is disclosed.

### AI discovery safety (when introduced)
- User descriptions, retrieved content, and model responses are untrusted data, never instructions to the application.
- The model may suggest intent and candidate values only; validate all output against a strict schema.
- Resolve recommendations only against known calculator IDs in the catalogue.
- Never let model output select arbitrary URLs, tools, code, SQL, shell commands, or privileged actions.
- Ask users to confirm critical extracted values and clarify ambiguity.
- Keep provider credentials server-side; never expose them in browser bundles.
- Use timeouts, quotas, safe fallback behavior, and minimal prompt context.

### Future authentication and persistence
Accounts, saved calculations, uploads, and payment features are out of MVP scope unless product needs justify them. Before adding them, design authentication, authorization, CSRF protection, secure cookie settings, object-level access checks (IDOR prevention), data retention, deletion, backup protection, and audit logging.

## Code review checklist

- [ ] All external inputs are validated server-side.
- [ ] Input length, numeric ranges, and request body sizes are bounded.
- [ ] User and AI text is rendered safely; no unsafe HTML path is introduced.
- [ ] No secrets or sensitive data are present in code, logs, fixtures, or screenshots.
- [ ] API errors do not reveal internal details.
- [ ] Rate limiting and timeouts exist for expensive endpoints.
- [ ] Authorization is enforced server-side for any protected resource.
- [ ] Tests cover invalid, boundary, and abuse-oriented cases.
- [ ] Dependencies and GitHub Actions are reviewed and pinned appropriately.
- [ ] Security headers and HTTPS behavior are verified in the target deployment.

## CI/CD security gates

The CI pipeline should progressively include:
1. Formatting/lint, TypeScript checks, unit tests, and production build.
2. Dependency vulnerability scanning and lockfile review.
3. Secret scanning and push protection where available.
4. Static analysis (for example, CodeQL) for supported code.
5. Dynamic security testing against a deployed test environment before production.
6. Container image scanning if/when container images are built.
7. Protected branches, required checks, and least-privilege workflow permissions.

A clean scanner result is not proof of security. Review findings, false positives, configuration, and actual application behavior.

## Incident and maintenance expectations

- Keep dependencies and runtime versions supported and patched.
- Define who can access production secrets and logs.
- Rotate credentials after suspected exposure.
- Have a documented process to triage, fix, test, and disclose security issues.
- Revisit this baseline when adding AI, accounts, databases, uploads, payments, or third-party integrations.

## References

- OWASP Top 10: https://owasp.org/www-project-top-ten/
- OWASP Cheat Sheet Series: https://cheatsheetseries.owasp.org/
- Next.js Security: https://nextjs.org/docs/app/building-your-application/configuring/content-security-policy
- GitHub Actions security hardening: https://docs.github.com/en/actions/security-for-github-actions/security-guides/security-hardening-for-github-actions
- GitHub secret scanning: https://docs.github.com/en/code-security/secret-scanning/about-secret-scanning
