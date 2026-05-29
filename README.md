# Private Password Checker

A privacy-first password strength checker used by **ClearHowGuide**.

This tool checks the strength of a password pattern locally in the browser and gives educational feedback about length, character types, common patterns, suggestions, and estimated crack time.

**Live demo:**  
https://clearhowguide.com/en/security/create-a-strong-password/#private-password-strength-checker

---

## Why this exists

Most password advice is either too vague or too focused on outdated rules like “add one uppercase letter, one number, and one symbol.”

This checker is designed to teach a better security habit:

- longer passwords are usually stronger;
- unique passwords matter more than reused complex-looking passwords;
- predictable substitutions like `P@ssw0rd!` are still weak;
- password managers are the safest way to use strong unique passwords;
- MFA or 2FA should be enabled for important accounts.

---

## Privacy promise

This tool is designed to be privacy-first:

- it runs locally in the browser;
- it does not send the typed password to ClearHowGuide;
- it does not store the typed password in localStorage;
- it does not store the typed password in sessionStorage;
- it does not use IndexedDB;
- it does not use cookies;
- it does not call fetch from the checker component;
- it does not use navigator.sendBeacon;
- it does not send analytics events with the password;
- it does not log the password to the console.

For maximum safety, users should still test a similar password pattern instead of typing a real password they already use.

---

## What it checks

The checker currently shows:

- score label;
- password length;
- character types used;
- obvious repeated characters;
- common words or simple sequences;
- keyboard-like patterns detected by zxcvbn-ts;
- date-like patterns;
- estimated offline crack time;
- practical improvement suggestions.

---

## Technology

This project uses:

- Astro component source;
- vanilla browser JavaScript;
- zxcvbn-ts for password strength estimation.

zxcvbn-ts is used because it can detect common password patterns, dictionary words, repeated patterns, sequences, dates, keyboard patterns, and other predictable structures better than simple “uppercase + number + symbol” rules.

---

## Source file

The main source file is:

```text
src/PasswordStrengthChecker.astro
```

This is the component used by ClearHowGuide in the article:

```text
How to Create a Strong Password
```

Demo:

```text
https://clearhowguide.com/en/security/create-a-strong-password/#private-password-strength-checker
```

---

## Install

```bash
npm install
```

---

## Run checks

```bash
npm run check
```

This runs:

```bash
npm run source:check
npm run privacy:check
```

The privacy check verifies that the checker component does not contain direct usage of storage, cookies, network calls, beacon calls, analytics calls, or debug logging patterns.

---

## Important limitation

This checker provides an educational estimate.

Real password cracking difficulty depends on many factors, including:

- the website or app storing the password;
- hashing algorithm;
- salting and key stretching;
- server rate limits;
- account lockout rules;
- MFA or 2FA;
- breach exposure;
- attacker resources;
- whether the password has been reused elsewhere.

Do not treat any password strength estimate as a guarantee.

---

## Security

Please do not open public issues for vulnerabilities.

Read:

```text
SECURITY.md
```

for responsible disclosure instructions.

---

## Privacy

Read:

```text
PRIVACY.md
```

for the privacy model of this tool.

---

## License

MIT License.

See:

```text
LICENSE
```
