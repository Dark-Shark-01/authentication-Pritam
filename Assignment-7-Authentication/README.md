# Assignment 7 — Premium Authentication System

A responsive React authentication assignment with a simulated JWT-like token flow, protected dashboard, remember-me behavior, form validation and a password-strength meter.

## Requirements

- Node.js 18.18+ (or a current LTS release)
- npm
- VS Code (recommended)

## Run on Windows

1. Extract `Assignment-7-Authentication.zip`.
2. Open the extracted folder in VS Code.
3. Open **Terminal → New Terminal**.
4. Run:

```powershell
npm install
npm run dev
```

5. Open the local URL printed by Vite (usually `http://localhost:5173`).

To create a production build:

```powershell
npm run build
npm run preview
```

## Demo login

This is a college frontend simulation. Enter any non-empty username and password. There is no real user database and no password is saved.

- Empty username: validation error.
- Empty password: validation error.
- Show/hide password: eye button.
- Remember me checked: simulated session stored in `localStorage` (7-day token expiry).
- Remember me unchecked: simulated session stored in `sessionStorage` (1-day token expiry; cleared when the browser session ends).
- Logout clears both storage entries and redirects to login.
- Protected dashboard routes redirect unauthenticated visitors to `/login`.

## Project structure

```text
Assignment-7-Authentication/
├── index.html
├── package.json
├── vite.config.js
├── .gitignore
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── styles.css
    ├── auth/
    │   ├── AuthContext.jsx
    │   └── token.js
    ├── components/
    │   ├── DashboardLayout.jsx
    │   ├── PasswordStrength.jsx
    │   └── Toast.jsx
    └── pages/
        ├── LoginPage.jsx
        └── DashboardPage.jsx
```

## Important security note

The token is intentionally a **JWT-like frontend simulation**, not a real JWT. It is unsigned and its signature is a fixed demo string. Browser storage can be inspected or modified by the user. Do not use this implementation for real authentication.

A production system should use a backend, HTTPS, secure password hashing (such as Argon2id or bcrypt), proper signed tokens or secure server sessions, and secure cookie settings. Never store plaintext passwords.

## Assignment feature checklist

- [x] Username and password login form
- [x] Show/hide password
- [x] Required-field validation and useful errors
- [x] Password strength: Weak, Medium, Strong, Very Strong
- [x] Simulated JWT-like token generation and expiry validation
- [x] Protected dashboard and redirect when signed out
- [x] Logged-in username and session details
- [x] Remember Me with localStorage / sessionStorage
- [x] Logout clears authentication state and redirects
- [x] Overview, Profile, Security and Settings sections
- [x] Toast notifications and responsive layout
- [x] Theme toggle in dashboard top bar

## GitHub upload

Create an empty repository on GitHub, then run these commands from the project folder:

```powershell
git init
git add .
git commit -m "Complete Assignment 7 authentication system"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

Replace the URL with your own repository URL. If `origin` already exists, use:

```powershell
git remote set-url origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

## Logical test plan

1. Open `/dashboard` in a fresh browser session: it should redirect to `/login`.
2. Submit with both fields empty: both required errors should appear.
3. Enter a username only: password-required error should appear.
4. Type a password: the strength label and meter should update.
5. Toggle the eye icon: password visibility should change.
6. Sign in with any non-empty values: dashboard should open and show the username.
7. Refresh the dashboard: the active session should restore.
8. Sign out: storage is cleared and login page appears.
9. Sign in with Remember Me unchecked, then close the browser session: the session should not persist after that browser session ends.
10. Inspect the Security page for token status, expiry and simulation warning.

## Notes

This ZIP is a standalone Assignment 7 starter implementation. Your Assignment 6 source was not provided, so no Assignment 6 code or features have been merged. Once you share Assignment 6, its existing features can be integrated without replacing them.
