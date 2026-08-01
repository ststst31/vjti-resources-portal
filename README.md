# VJTI Notes Portal

A resource portal for the VJTI Academics Vertical — students sign in with their
official VJTI email and get quick access to branch-wise notes (organized by
year) and internship prep resources, all stored in Google Drive.

## Project structure

```
vjti-notes-portal/
├── index.html        # Page markup only
├── css/
│   └── style.css     # All styling (fonts, layout, animations, components)
├── js/
│   ├── auth.js        # Sign-in logic (bypass / dummy / Firebase modes)
│   └── app.js          # Portal logic (year/branch data, rendering, modals)
├── assets/
│   └── vjti-logo.png  # Crest/logo used across the login screen and header
└── README.md
```

## Running it locally

No build step or server required — it's plain HTML/CSS/JS.

1. Clone the repo:
   ```bash
   git clone https://github.com/<your-username>/vjti-notes-portal.git
   cd vjti-notes-portal
   ```
2. Open `index.html` directly in a browser, **or** for the closest match to
   how it'll behave when hosted, serve it locally:
   ```bash
   python3 -m http.server 8000
   ```
   then visit `http://localhost:8000`.

## Configuring sign-in

Open `js/auth.js` and change the `AUTH_MODE` constant near the top:

| Mode        | Behavior                                                                 |
|-------------|---------------------------------------------------------------------------|
| `'bypass'`  | Skips login entirely — goes straight to the portal. Useful for UI testing. |
| `'dummy'`   | Shows a plain email input; only checks the domain client-side (no real verification). |
| `'firebase'`| Real Google Sign-In via Firebase, restricted to `@vjti.ac.in` addresses.  |

To use `'firebase'` mode, fill in `firebaseConfig` in `js/auth.js` with your
own Firebase project's values (Firebase console → Project settings → General →
Your apps → SDK setup and config).

## Adding notes links

Open `js/app.js` and edit the `NOTES` object — it's keyed by year, then branch
code, with an array of `{ label, link }` resource entries per branch. Leave a
branch's array empty (`[]`) if notes aren't uploaded yet.

The internship prep resources link is the `INTERNSHIP_PREP_LINK` constant near
the top of the same file.

## Deploying

Since this is static HTML/CSS/JS, it can be hosted for free on **GitHub
Pages**:

1. Push this repo to GitHub.
2. Go to the repo's **Settings → Pages**.
3. Under "Build and deployment", set **Source** to `Deploy from a branch`,
   branch `main`, folder `/ (root)`.
4. Your site will be live at `https://<your-username>.github.io/vjti-notes-portal/`.

## License

MIT — see [LICENSE](LICENSE).
