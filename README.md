# 🔐 Private Password Checker

**A privacy-first password strength checker used by [ClearHowGuide](https://clearhowguide.com).**

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
![Privacy First](https://img.shields.io/badge/privacy-first-brightgreen.svg)
![No Tracking](https://img.shields.io/badge/tracking-none-success.svg)
![Password Storage](https://img.shields.io/badge/password%20storage-none-success.svg)

---

## ✨ Live demo

Try the checker here:

👉 **https://clearhowguide.com/en/security/create-a-strong-password/#private-password-strength-checker**

---

## 🧭 What is this?

**Private Password Checker** is a small, privacy-first password strength checker.

It helps users understand whether a password pattern is weak, predictable, too short, reused-looking, or stronger than average.

The tool gives educational feedback about:

- 🔢 password length;
- 🔡 character types;
- 🔁 repeated characters;
- 🧩 common words and predictable patterns;
- 📅 date-like patterns;
- ⏳ estimated offline crack time;
- ✅ practical improvement suggestions.

---

## 🔒 Privacy promise

This project is designed around one simple promise:

> **Your password should not leave your browser.**

The checker is designed to avoid:

- ❌ sending the typed password to ClearHowGuide;
- ❌ saving the typed password in `localStorage`;
- ❌ saving the typed password in `sessionStorage`;
- ❌ using `IndexedDB`;
- ❌ using cookies;
- ❌ calling `fetch()` from the checker component;
- ❌ using `navigator.sendBeacon`;
- ❌ sending analytics events with the password;
- ❌ logging the password to the console.

The checker runs locally in the browser and displays the result on the page.

> For maximum safety, users should still test a similar password pattern instead of typing a real password they already use.

---

## 🧠 Why this exists

Many password strength tools still encourage outdated habits like:

<pre><code>Add one uppercase letter, one number, and one symbol.</code></pre>

That is not enough.

A password like this can still be weak:

<pre><code>P@ssw0rd!</code></pre>

It uses uppercase, lowercase, numbers, and symbols — but it is still predictable.

This checker is designed to teach better habits:

- ✅ use long passwords;
- ✅ use unique passwords for every important account;
- ✅ avoid common words, names, dates, and keyboard patterns;
- ✅ use a password manager;
- ✅ enable MFA or 2FA when available.

---

## 🧪 What it checks

| Area | What the checker looks for |
|---|---|
| **Length** | Whether the password is short or closer to a safer length |
| **Character types** | Lowercase, uppercase, numbers, symbols, spaces, Unicode |
| **Common patterns** | Simple sequences, common words, repeated characters |
| **Date-like patterns** | Years or date-like structures |
| **zxcvbn-ts analysis** | Dictionary words, keyboard patterns, repeated patterns, sequences |
| **Estimated crack time** | Educational offline cracking estimate |
| **Suggestions** | Practical advice to improve the password |

---

## ⚙️ Technology

This project uses:

- ⚡ Astro component source;
- 🧩 vanilla browser JavaScript;
- 🔐 `zxcvbn-ts` for password strength estimation.

Main source file:

<pre><code>src/PasswordStrengthChecker.astro</code></pre>

---

## 📦 Install

Run:

<pre><code>npm install</code></pre>

---

## ✅ Run checks

Run:

<pre><code>npm run check</code></pre>

This runs:

- `npm run source:check`
- `npm run privacy:check`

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

<pre><code>scripts/privacy-check.mjs</code></pre>

It checks the component source for these forbidden patterns:

<pre><code>localStorage
sessionStorage
indexedDB
document.cookie
fetch(
navigator.sendBeacon
umami.track
console.log</code></pre>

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

> Do not treat any score as **unhackable**.

---

## 🗂️ Repository structure

<pre><code>private-password-checker/
├─ .github/
│  ├─ ISSUE_TEMPLATE/
│  │  ├─ bug_report.md
│  │  ├─ config.yml
│  │  └─ feature_request.md
│  └─ PULL_REQUEST_TEMPLATE.md
├─ scripts/
│  └─ privacy-check.mjs
├─ src/
│  └─ PasswordStrengthChecker.astro
├─ CHANGELOG.md
├─ CODE_OF_CONDUCT.md
├─ CONTRIBUTING.md
├─ LICENSE
├─ PRIVACY.md
├─ README.md
├─ SECURITY.md
├─ SUPPORT.md
├─ package-lock.json
└─ package.json</code></pre>

---

## 🤝 Contributing

Contributions are welcome if they improve:

- 🔒 privacy;
- 🛡️ security;
- ♿ accessibility;
- 🧠 feedback quality;
- 🧾 documentation clarity;
- 🧹 maintainability.

Please read:

👉 **[CONTRIBUTING.md](CONTRIBUTING.md)**

before opening a pull request.

---

## 🛡️ Security

Please do not report vulnerabilities in public issues.

Read:

👉 **[SECURITY.md](SECURITY.md)**

for responsible disclosure instructions.

---

## 🌿 Code of Conduct

This project follows a contributor code of conduct.

Read:

👉 **[CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)**

before participating.

---

## 💬 Support

Need help or want to ask a non-sensitive question?

Read:

👉 **[SUPPORT.md](SUPPORT.md)**

---

## 📜 License

MIT License.

See:

👉 **[LICENSE](LICENSE)**

---

## 🧩 Used by

This checker is used by ClearHowGuide in the guide:

**How to Create a Strong Password**

Demo:

👉 **https://clearhowguide.com/en/security/create-a-strong-password/#private-password-strength-checker**
