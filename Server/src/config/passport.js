const passport = require("passport");
const GoogleStrategy = require("passport-google-oauth20").Strategy;

const ALLOWED_DOMAIN = "vjti.ac.in";

/**
 * Check if an email belongs to VJTI.
 * Accepts the root domain (vjti.ac.in) and any subdomain
 * (e.g. et.vjti.ac.in, b25el.vjti.ac.in).
 */
function isAllowedEmail(email) {
  if (!email || !email.includes("@")) return false;
  const domain = email.split("@")[1].toLowerCase();
  return domain === ALLOWED_DOMAIN || domain.endsWith("." + ALLOWED_DOMAIN);
}

passport.serializeUser((user, done) => {
  done(null, user);
});

passport.deserializeUser((user, done) => {
  done(null, user);
});

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: "https://vjti-resources-portal.onrender.com/api/auth/google/callback",
    },
    (accessToken, refreshToken, profile, done) => {
      const email = profile.emails?.[0]?.value || "";

      if (!isAllowedEmail(email)) {
        // Pass an error message — the callback route will read it
        return done(null, false, {
          message: "Only @vjti.ac.in email addresses are allowed.",
        });
      }

      const user = {
        id: profile.id,
        email,
        name: profile.displayName,
        avatar: profile.photos?.[0]?.value || null,
      };

      return done(null, user);
    }
  )
);

module.exports = { isAllowedEmail };
