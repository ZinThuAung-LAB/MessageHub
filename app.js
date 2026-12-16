require("dotenv").config();
const session = require("express-session");
const connectPgSimple = require("connect-pg-simple");
const pool = require("./db/pool");
const express = require("express");
const indexRouter = require("./routes/indexRouter");
const authRouter = require("./routes/authRouter");
const passport = require("passport");
const membershipRouter = require("./routes/membershipRouter");
const messageRouter = require("./routes/messageRouter");

const app = express();

if (process.env.NODE_ENV === "production") {
  app.set("trust proxy", 1);
}
const PORT = process.env.PORT || 3000;

// View engine
app.set("view engine", "ejs");

// Middleware

// Body parser
app.use(express.urlencoded({ extended: true }));

// Static files
app.use(express.static("public"));

// Session
const PgSessionStore = connectPgSimple(session);

app.use(
  session({
    store: new PgSessionStore({
      pool: pool,
      tableName: "session",
      createTableIfMissing: true,
    }),
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 1000 * 60 * 60 * 24,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
    },
  }),
);

// Passport
app.use(passport.initialize());
app.use(passport.session());

app.use((req, res, next) => {
  res.locals.currentUser = req.user;
  next();
});

// route
app.use("/", indexRouter);
app.use("/auth", authRouter);
app.use("/membership", membershipRouter);
app.use("/messages", messageRouter);

// Start server
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Members Only running on http://localhost:${PORT}`);
});
