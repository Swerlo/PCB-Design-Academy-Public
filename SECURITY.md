# Security Policy

## Reporting a vulnerability

Please do not publish exploit details, credentials, private keys, or personal data in a public issue.

Report suspected security vulnerabilities privately to the repository owner through GitHub's private vulnerability reporting feature, if enabled. If private reporting is unavailable, contact the maintainer through a trusted private channel and provide only the minimum information needed to reproduce the issue.

## Secret-handling rules

- Never commit passwords, API tokens, private keys, certificates, production connection strings, or personal data.
- Keep local environment files and credential material outside version control.
- If a credential may have been exposed, revoke or rotate it immediately. Removing it from the latest file does not remove it from Git history.
- Review dependency and workflow changes before merging.
- Production builds must not publish source maps unless there is a deliberate, reviewed reason.

## Scope

This policy covers the source code, documentation, build configuration, and GitHub Actions workflows in this repository. It does not certify the electrical, EMC, safety, or manufacturing correctness of any educational PCB design.
