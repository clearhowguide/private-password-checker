# Privacy Policy for Private Password Checker

This document describes the privacy model of the **Private Password Checker** published by ClearHowGuide.

Live demo:

```text
https://clearhowguide.com/en/security/create-a-strong-password/#private-password-strength-checker
```

---

## Summary

The checker is designed to run locally in the user's browser.

The password or password pattern typed into the checker is not intentionally sent to ClearHowGuide, stored by the checker, cached by the checker, logged by the checker, or saved by the checker.

---

## What the checker does not do

The checker component is designed not to use:

- localStorage;
- sessionStorage;
- IndexedDB;
- document.cookie;
- fetch from the checker component;
- navigator.sendBeacon;
- password analytics events;
- console logging of the password.

---

## What the checker does

The checker reads the current value typed into the password input field and evaluates it inside the browser using local JavaScript.

It displays educational feedback such as:

- score;
- length;
- character types;
- detected patterns;
- improvement suggestions;
- estimated crack time.

---

## Analytics

The checker component is designed not to send the typed password to analytics.

If the website using this component has general analytics installed, those analytics should never collect the value typed into the password field.

---

## Browser behavior

The input field uses:

```html
autocomplete="new-password"
spellcheck="false"
autocapitalize="off"
```

This is intended to reduce unwanted browser assistance.

However, browser extensions, password managers, malware, screen recorders, operating-system features, or third-party tools installed on the user's device are outside the control of this component.

---

## Safety recommendation

Users should avoid typing a real password they already use.

For maximum safety, users should test a similar password pattern instead.

Example:

Instead of testing a real password, test a structurally similar example with changed words and numbers.

---

## Data retention

The checker itself does not retain typed passwords.

When the page is closed, refreshed, or the input is cleared, the checker does not preserve the typed value.

---

## Contact

For privacy concerns related to this open-source checker, use the contact options provided by ClearHowGuide or open a non-sensitive GitHub issue.

Do not include real passwords in any message, issue, screenshot, email, or report.
