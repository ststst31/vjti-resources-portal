const router = require("express").Router();
const { OAuth2Client } = require("google-auth-library");
const { isAllowedEmail } = require("../config/passport");

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// Verify Google ID token sent from the frontend popup
router.post("/google/verify", async (req, res) => {
  const { credential } = req.body;
  if (!credential) return res.status(400).json({ error: "No credential provided." });

  try {
    const ticket = await client.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();
    const email = payload.email || "";

    if (!isAllowedEmail(email)) {
      return res.status(403).json({ error: "Only @vjti.ac.in email addresses are allowed." });
    }

    const user = {
      id: payload.sub,
      email,
      name: payload.name,
      avatar: payload.picture || null,
    };

    // Manually establish session (replaces passport.serializeUser)
    req.session.user = user;

    return res.json({ user });
  } catch (err) {
    console.error("Token verification failed:", err.message);
    return res.status(401).json({ error: "Invalid Google token." });
  }
});

// Return the currently logged-in user (or 401)
router.get("/me", (req, res) => {
  if (req.session.user) {
    return res.json({ user: req.session.user });
  }
  return res.status(401).json({ user: null });
});

// Sign out
router.post("/logout", (req, res, next) => {
  req.session.destroy((err) => {
    if (err) return next(err);
    res.clearCookie("connect.sid");
    res.json({ message: "Logged out" });
  });
});

module.exports = router;
