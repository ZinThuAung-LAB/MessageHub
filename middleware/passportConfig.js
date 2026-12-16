const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;
const bcrypt = require("bcryptjs");
const userModel = require("../models/userModel");

passport.use(
  new LocalStrategy(
    {
      usernameField: "username",
      passwordField: "password",
    },
    async (username, password, done) => {
      try {
        const user = await userModel.findUserByUsername(
          username.trim().toLowerCase(),
        );

        if (!user) {
          return done(null, false, {
            message: "Incorrect username or password.",
          });
        }

        const passwordMatch = await bcrypt.compare(
          password,
          user.password_hash,
        );

        if (!passwordMatch) {
          return done(null, false, {
            message: "Incorrect username or password.",
          });
        }

        const { password_hash, ...safeUser } = user;

        return done(null, safeUser);
      } catch (error) {
        return done(error);
      }
    },
  ),
);

passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const user = await userModel.findUserById(id);

    return done(null, user || false);
  } catch (error) {
    return done(error);
  }
});

module.exports = passport;
