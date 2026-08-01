document.addEventListener('DOMContentLoaded', function () {

  // ---------------------------------------------------------------------
  // AUTH_MODE controls how sign-in works right now:
  //   'bypass'  - skip login entirely, go straight to the portal (testing UI only)
  //   'dummy'   - simple email form, checks the domain client-side only,
  //               no real verification. Good for testing the login flow.
  //   'firebase'- real Google Sign-In via Firebase, restricted to vjti.ac.in
  // ---------------------------------------------------------------------
  const AUTH_MODE = 'dummy';

  const ALLOWED_DOMAIN = "vjti.ac.in";

  // VJTI ids look like ss_parkhe@b25el.vjti.ac.in — the part before "vjti.ac.in"
  // varies per batch/branch (e.g. b25el), so we accept vjti.ac.in itself AND
  // any subdomain of it, rather than requiring an exact match.
  function isAllowedEmail(email) {
    if (!email || email.indexOf('@') === -1) return false;
    const domain = email.split('@')[1].toLowerCase();
    return domain === ALLOWED_DOMAIN || domain.endsWith('.' + ALLOWED_DOMAIN);
  }

  const loginScreen = document.getElementById('loginScreen');
  const portal = document.getElementById('portal');
  const loginBtn = document.getElementById('googleLoginBtn');
  const loginError = document.getElementById('loginError');
  const signOutBtn = document.getElementById('signOutBtn');
  const userChip = document.getElementById('userChip');
  const dummyForm = document.getElementById('dummyLoginForm');
  const dummyEmailInput = document.getElementById('dummyEmailInput');
  const dummyContinueBtn = document.getElementById('dummyContinueBtn');

  function enterPortal(label) {
    loginScreen.style.display = 'none';
    portal.style.display = 'block';
    userChip.textContent = label;
    initReveal();
  }

  function exitPortal() {
    loginScreen.style.display = 'flex';
    portal.style.display = 'none';
  }

  if (AUTH_MODE === 'bypass') {
    signOutBtn.style.display = 'none';
    enterPortal('Preview mode (auth bypassed)');
    return; // skip loading Firebase entirely while in preview mode
  }

  if (AUTH_MODE === 'dummy') {
    // Show the plain email form instead of the Google button. This is a
    // stand-in for testing only — it does NOT verify identity, it just
    // checks the domain typed in, client-side.
    loginBtn.style.display = 'none';
    dummyForm.style.display = 'block';

    dummyContinueBtn.addEventListener('click', () => {
      loginError.textContent = '';
      const email = (dummyEmailInput.value || '').trim();
      if (!isAllowedEmail(email)) {
        loginError.textContent = `Please enter an email ending in ${ALLOWED_DOMAIN}.`;
        return;
      }
      enterPortal(email + ' (dummy login, not verified)');
    });

    signOutBtn.addEventListener('click', () => {
      exitPortal();
      dummyEmailInput.value = '';
    });

    return; // skip loading Firebase entirely in dummy mode
  }

  // ---------------------------------------------------------------------
  // EDIT HERE: paste your Firebase project config (Firebase console →
  // Project settings → General → Your apps → SDK setup and config).
  // ---------------------------------------------------------------------
  const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    appId: "YOUR_APP_ID"
  };

  // Firebase is only fetched when auth is actually needed, via dynamic
  // import — this avoids the file:// restrictions that block top-level
  // <script type="module"> tags when a page is opened directly as a file.
  (async function initFirebase() {
    try {
      const { initializeApp } = await import("https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js");
      const {
        getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged
      } = await import("https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js");

      const app = initializeApp(firebaseConfig);
      const auth = getAuth(app);
      const provider = new GoogleAuthProvider();
      // Note: Google's "hd" hint only reliably matches an exact primary
      // Workspace domain, not sub-domains like b25el.vjti.ac.in, so we
      // don't rely on it — the real check happens via isAllowedEmail().

      loginBtn.addEventListener('click', async () => {
        loginError.textContent = '';
        try {
          const result = await signInWithPopup(auth, provider);
          const email = result.user.email || '';
          if (!isAllowedEmail(email)) {
            await signOut(auth);
            loginError.textContent = `Please sign in with your official VJTI ID (ending in ${ALLOWED_DOMAIN}).`;
          }
        } catch (err) {
          loginError.textContent = "Sign-in failed. Please check the Firebase setup and try again.";
          console.error(err);
        }
      });

      signOutBtn.addEventListener('click', () => signOut(auth));

      onAuthStateChanged(auth, (user) => {
        const verified = user && isAllowedEmail(user.email);
        if (verified) {
          enterPortal(user.email);
        } else {
          exitPortal();
        }
      });
    } catch (err) {
      loginError.textContent = "Could not load sign-in. Check your Firebase setup.";
      console.error(err);
    }
  })();

});
