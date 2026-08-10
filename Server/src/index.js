require("dotenv").config();
const express = require("express");
const cors = require("cors");
const session = require("express-session");
const FileStore = require("session-file-store")(session);

const authRoutes = require("./routes/auth");

const app = express();
const PORT = process.env.PORT || 5000;

// --------------- Middleware ---------------
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true, // allow cookies to be sent cross-origin
  })
);

app.use(express.json());

const isProduction = process.env.NODE_ENV === "production";

app.use(
  session({
    store: new FileStore({
      path: "./sessions",  // sessions stored on disk
      ttl: 86400,          // 1 day in seconds
      retries: 0,
    }),
    secret: process.env.SESSION_SECRET || "fallback-secret",
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 24 * 60 * 60 * 1000, // 1 day
      httpOnly: true,
      secure: isProduction,           // true on HTTPS (Render), false locally
      sameSite: isProduction ? "none" : "lax", // cross-origin cookies require "none"
    },
  })
);

// --------------- Routes ---------------
app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.json({ status: "VJTI Resources Portal API is running" });
});

// --------------- Start ---------------
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
