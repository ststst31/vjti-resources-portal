const router = require("express").Router();
const passport = require("passport");

// Kick off Google OAuth flow
router.get(
  "/google",
  passport.authenticate("google", {
    scope: ["profile", "email"],
    // hd hint isn't reliable for subdomains, so we validate server-side
  })
);

// Google redirects here after consent screen
router.get(
  "/google/callback",
  passport.authenticate("google", {
    failureRedirect: `${process.env.CLIENT_URL}/login?error=unauthorized`,
  }),
  (req, res) => {
    // Successful auth — redirect to the React client
    res.redirect(process.env.CLIENT_URL);
  }
);

// Return the currently logged-in user (or 401)
router.get("/me", (req, res) => {
  if (req.isAuthenticated()) {
    return res.json({ user: req.user });
  }
  return res.status(401).json({ user: null });
});

// Sign out
router.post("/logout", (req, res, next) => {
  req.logout((err) => {
    if (err) return next(err);
    req.session.destroy(() => {
      res.clearCookie("connect.sid");
      res.json({ message: "Logged out" });
    });
  });
});

module.exports = router;
