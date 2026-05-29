# Security Policy

Thank you for helping keep **Private Password Checker** and ClearHowGuide users safe.

---

## Supported versions

This repository currently maintains the latest version of the checker source.

| Version | Supported |
|---|---|
| Latest main branch | Yes |
| Older copied versions | No |

---

## Responsible disclosure

If you find a security issue, please do not publish it in a public GitHub issue.

Examples of security issues include:

- password values being sent over the network;
- password values being stored;
- password values being logged;
- unexpected analytics collection;
- cross-site scripting risk;
- unsafe dependency behavior;
- misleading privacy behavior.

---

## How to report a vulnerability

Please report security issues privately.

Use one of these methods:

1. If GitHub private vulnerability reporting is enabled for this repository, use it.
2. Otherwise, contact ClearHowGuide through the official website contact page.

Official website:

```text
https://clearhowguide.com/en/contact/
```

Please include:

- a clear description of the issue;
- steps to reproduce;
- affected file or line if known;
- browser and operating system if relevant;
- proof of concept if safe to share;
- whether the issue is already public.

Do not include real passwords in the report.

---

## What not to do

Please do not:

- test with real passwords;
- publish exploit details before a fix is available;
- attack ClearHowGuide infrastructure;
- run automated scanning against ClearHowGuide without permission;
- attempt to access data that is not yours.

---

## Expected response

We aim to review valid security reports carefully and fix confirmed issues as soon as reasonably possible.

This is a small open-source project, so response times may vary.

---

## Security design goals

The checker should not:

- store passwords;
- cache passwords;
- send passwords to ClearHowGuide;
- send passwords to analytics;
- log passwords;
- use cookies for password data;
- use localStorage or sessionStorage for password data.

The checker should:

- run locally in the browser;
- give educational feedback;
- clearly explain its limitations;
- advise users not to type real passwords they already use.
