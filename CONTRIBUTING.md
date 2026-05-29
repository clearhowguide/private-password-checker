# 🤝 Contributing to Private Password Checker

Thank you for your interest in contributing to **Private Password Checker**.

This project is intentionally small, privacy-first, and educational. Contributions should preserve that spirit.

---

## ✅ What we welcome

We welcome contributions that improve:

- 🔐 privacy;
- 🛡️ security;
- ♿ accessibility;
- 🧠 password feedback quality;
- 🧾 documentation clarity;
- 🧪 test coverage;
- 🧹 code maintainability;
- 🌍 language clarity for non-expert users.

---

## ❌ What we do not want

Please avoid changes that:

- send typed passwords to a server;
- store typed passwords in browser storage;
- add analytics around typed passwords;
- log typed passwords;
- add unnecessary dependencies;
- make the checker harder to understand;
- promote misleading “100% secure” claims;
- encourage users to type real passwords they already use.

---

## 🧭 Project principles

This project follows these principles:

1. **Privacy first**  
   The typed password should not leave the browser.

2. **Educational, not magical**  
   The checker should explain risk clearly, without pretending to guarantee security.

3. **Simple by default**  
   The project should stay lightweight and understandable.

4. **No dark patterns**  
   The tool should not pressure users into sharing email addresses or installing unrelated products.

5. **Clear language**  
   Feedback should be understandable by normal users, not only security experts.

---

## 🛠️ Local setup

Clone the repository:

```bash
git clone https://github.com/clearhowguide/private-password-checker.git
cd private-password-checker
```

Install dependencies:

```bash
npm install
```

Run checks:

```bash
npm run check
```

---

## 🔍 Privacy check

Before submitting changes, run:

```bash
npm run privacy:check
```

The check should pass without forbidden patterns.

Forbidden patterns currently include:

```text
localStorage
sessionStorage
indexedDB
document.cookie
fetch(
navigator.sendBeacon
umami.track
console.log
```

---

## 🌱 How to contribute

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Run the checks.
5. Open a pull request.

Example:

```bash
git checkout -b improve-password-feedback
npm run check
git add .
git commit -m "Improve password feedback messages"
git push origin improve-password-feedback
```

Then open a pull request on GitHub.

---

## 🧪 Pull request checklist

Before opening a pull request, confirm:

- [ ] I did not add password storage.
- [ ] I did not add password network submission.
- [ ] I did not add password analytics.
- [ ] I did not add password console logging.
- [ ] I ran `npm run check`.
- [ ] I updated documentation if needed.
- [ ] I kept the language clear for non-expert users.

---

## 🐛 Reporting bugs

For normal bugs, open a GitHub issue.

Please include:

- what happened;
- what you expected;
- steps to reproduce;
- browser and operating system;
- screenshots if useful.

Do not include real passwords in issues or screenshots.

---

## 🛡️ Reporting security issues

Do not report security vulnerabilities in public issues.

Please read:

```text
SECURITY.md
```

---

## 💬 Communication style

Please be kind, direct, and constructive.

This is a small open-source project. Clear reports, small pull requests, and respectful feedback are appreciated.
