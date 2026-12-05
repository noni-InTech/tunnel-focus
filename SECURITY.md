# Security Policy

## Supported Versions

Only the latest release deployed on `main` is actively supported with security updates.

| Version | Supported          |
| ------- | ------------------ |
| 1.0.x   | :white_check_mark: |

## Reporting a Vulnerability

**Please do not report security vulnerabilities through public GitHub Issues, Discussions, or Pull Requests.**

Because Tunnel Focus interacts with browser APIs (Clipboard API, `localStorage`, Service Workers, and user-uploaded images), we take client-side security and XSS/data-handling issues seriously.

If you discover a security vulnerability, please report it privately:

1. **GitHub Private Vulnerability Reporting (Preferred):**
   - Go to the **Security** tab of the [noni-InTech/tunnel-focus](https://github.com/noni-InTech/tunnel-focus/security) repository and click **"Report a vulnerability"**.
2. **Direct Contact:**
   - Alternatively, email the maintainer directly at **[your-email@example.com]** with the subject line `[SECURITY] Tunnel Focus Vulnerability Report`.

### What to Include in Your Report

To help us reproduce and resolve the issue quickly, please include:
- A clear description of the vulnerability and its potential impact.
- Step-by-step instructions to reproduce the issue (including browser and OS details).
- Any proof-of-concept code, screenshots, or payloads.

### Response Timeline

- **Acknowledgment:** Within **48 hours** of receiving your report.
- **Status Update:** Within **5 business days** with an assessment and expected remediation timeline.
- Once a fix is deployed, we will coordinate disclosure and credit you in the release notes (unless you prefer to remain anonymous).
