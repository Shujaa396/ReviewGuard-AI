# Security Policy

## Reporting a vulnerability

Please do not disclose security vulnerabilities in public issues.

Use GitHub's **Report a vulnerability** feature in the repository's Security tab to submit a private report. Include:
- affected version or commit;
- impact and realistic attack scenario;
- steps to reproduce or a proof of concept;
- suggested mitigation, if known.

We will acknowledge reports as soon as reasonably possible and coordinate a fix before public disclosure.

## Safe usage

- Keep provider API keys in GitHub Actions secrets.
- Use the documented least-privilege workflow permissions.
- Prefer the `pull_request` event. Do not move this action into a privileged `pull_request_target` workflow that checks out and executes untrusted contributor code.
- Treat AI findings as suggestions requiring human verification.
