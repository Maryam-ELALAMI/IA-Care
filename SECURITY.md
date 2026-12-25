# Security Policy

## Supported Versions

We actively maintain and provide security patches for the following versions:

| Version | Supported          |
| ------- | ------------------ |
| 1.x     | :white_check_mark: |
| < 1.0   | :x:                |

## Reporting a Vulnerability

If you discover a security vulnerability within this project, please follow these guidelines:

1. **Do not create a public issue.**
2. Send an email directly to **oussousselhadji@gmail.com** with details about the vulnerability, including steps to reproduce and potential impact.
3. You will receive an acknowledgment within 48 hours, followed by updates on the remediation timeline.

## Local gateway credentials and medical data

Never embed provider secrets in browser code or Vite variables. Configure authentication in a trusted local server-side proxy; the browser client does not send a hardcoded token. Revoke/rotate any real prior credential. The Git history is retained. Do not submit real patient data to this academic prototype. See [AI verification scope](docs/AI_VERIFICATION.md).
