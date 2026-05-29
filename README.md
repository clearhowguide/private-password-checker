# 🔐 Private Password Checker

A privacy-first password strength checker used by ClearHowGuide.

Live demo:
https://clearhowguide.com/en/security/create-a-strong-password/#private-password-strength-checker

![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)
![Privacy First](https://img.shields.io/badge/privacy-first-brightgreen.svg)
![No Tracking](https://img.shields.io/badge/tracking-none-success.svg)
![Password Storage](https://img.shields.io/badge/password%20storage-none-success.svg)

---

## ✨ What is this?

Private Password Checker is a small, privacy-first password strength checker.

It helps users understand whether a password pattern is weak, predictable, too short, or stronger than average.

The tool gives educational feedback about:

- password length;
- character types;
- repeated characters;
- common words and predictable patterns;
- date-like patterns;
- estimated offline crack time;
- practical improvement suggestions.

---

## 🔒 Privacy promise

This project is designed around one simple promise:

Your password should not leave your browser.

The checker is designed to avoid:

- sending the typed password to ClearHowGuide;
- saving the typed password in localStorage;
- saving the typed password in sessionStorage;
- using IndexedDB;
- using cookies;
- calling fetch from the checker component;
- using navigator.sendBeacon;
- sending analytics events with the password;
- logging the password to the console.

The checker runs locally in the browser and displays the result on the page.

For maximum safety, users should still test a similar password pattern instead of typing a real password they already use.

---

## 🧠 Why this exists

Many password strength tools still encourage outdated habits like:

Add one uppercase letter, one number, and one symbol.

That is not enough.

A password like P@ssw0rd! uses uppercase, lowercase, numbers, and symbols, but it is still predictable.

This checker is designed to teach better habits:

- use long passwords;
- use unique passwords for every important account;
- avoid common words, names, dates, and keyboard patterns;
- use a password manager;
- enable MFA or 2FA when available.

---

## 🧪 What it checks

| Area | What the checker looks for |
|---|---|
| Length | Whether the password is short or closer to a safer length |
| Character types | Lowercase, uppercase, numbers, symbols, spaces, Unicode |
| Common patterns | Simple sequences, common words, repeated characters |
| Date-like patterns | Years or date-like structures |
| zxcvbn-ts analysis | Dictionary words, keyboard patterns, repeated patterns, sequences |
| Estimated crack time | Educational offline cracking estimate |
| Suggestions | Practical advice to improve the password |

---

## ⚙️ Technology

This project uses:

- Astro component source;
- vanilla browser JavaScript;
- zxcvbn-ts for password strength estimation.

Main source file:

src/PasswordStrengthChecker.astro

---

## 📦 Install

Run:

npm install

---

## ✅ Run checks

Run:

npm run check

This runs:

- npm run source:check
- npm run privacy:check

The privacy check verifies that the checker component does not contain direct usage of:

- storage APIs;
- cookies;
- network calls;
- beacon calls;
- analytics calls;
- debug logging patterns.

---

## 🧾 Current privacy check

The repository includes a simple privacy check script:

scripts/privacy-check.mjs

It checks the component source for these forbidden patterns:

- localStorage
- sessionStorage
- indexedDB
- document.cookie
- fetch(
- navigator.sendBeacon
- umami.track
- console.log

This does not replace a full security audit, but it helps prevent accidental regressions.

---

## 🚧 Important limitation

This checker provides an educational estimate, not a guarantee.

Real password cracking difficulty depends on many factors:

- how the website stores passwords;
- hashing algorithm;
- salting and key stretching;
- rate limits;
- account lockout protections;
- MFA or 2FA;
- whether the password appeared in breaches;
- attacker hardware;
- whether the password is reused elsewhere.

Do not treat any score as unhackable.

---

## 🗂️ Repository structure

private-password-checker/
  .github/
    ISSUE_TEMPLATE/
      bug_report.md
      config.yml
      feature_request.md
    PULL_REQUEST_TEMPLATE.md
  src/
    PasswordStrengthChecker.astro
  scripts/
    privacy-check.mjs
  README.md
  PRIVACY.md
  SECURITY.md
  CONTRIBUTING.md
  CODE_OF_CONDUCT.md
  SUPPORT.md
  CHANGELOG.md
  LICENSE
  package.json

---

## 🤝 Contributing

Contributions are welcome if they improve privacy, accessibility, security, clarity, or maintainability.

Please read CONTRIBUTING.md before opening a pull request.

---

## 🛡️ Security

Please do not report vulnerabilities in public issues.

Read SECURITY.md for responsible disclosure instructions.

---

## 🌿 Code of Conduct

This project follows a contributor code of conduct.

Read CODE_OF_CONDUCT.md before participating.

---

## 📜 License

MIT License.

See LICENSE.

---

## 🧩 Used by

This checker is used by ClearHowGuide in the guide:

How to Create a Strong Password

Demo:
https://clearhowguide.com/en/security/create-a-strong-password/#private-password-strength-checker
