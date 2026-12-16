const bcrypt = require("bcryptjs");
const { validationResult } = require("express-validator");
const userModel = require("../models/userModel");
const passport = require("../middleware/passportConfig");

function getSignupPage(req, res) {
  res.render("auth/signup", {
    errors: [],
    formData: {},
  });
}

async function postSignup(req, res, next) {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).render("auth/signup", {
      errors: errors.array(),
      formData: req.body,
    });
  }

  const { firstName, lastName, username, password } = req.body;

  try {
    const existingUser = await userModel.findUserByUsername(username);

    if (existingUser) {
      return res.status(409).render("auth/signup", {
        errors: [{ msg: "Username is already taken." }],
        formData: req.body,
      });
    }

    const passwordHash = await bcrypt.hash(password, 12);

    await userModel.createUser({ firstName, lastName, username, passwordHash });

    res.status(201).render("auth/signup-success", {
      username,
    });
  } catch (error) {
    if (error.code === "23505") {
      return res.status(409).render("auth/signup", {
        errors: [{ msg: "Username is already taken." }],
        formData: req.body,
      });
    }

    next(error);
  }
}

function getLoginPage(req, res) {
  res.render("auth/login", {
    errors: [],
    username: "",
  });
}

function postLogin(req, res, next) {
  passport.authenticate("local", (error, user, info) => {
    if (error) {
      return next(error);
    }

    if (!user) {
      return res.status(401).render("auth/login", {
        errors: [info.message],
        username: req.body.username,
      });
    }

    req.logIn(user, (error) => {
      if (error) {
        return next(error);
      }

      return res.redirect("/");
    });
  })(req, res, next);
}

function postLogout(req, res, next) {
  req.logout((error) => {
    if (error) {
      return next(error);
    }

    res.redirect("/");
  });
}

module.exports = {
  getSignupPage,
  postSignup,
  getLoginPage,
  postLogin,
  postLogout,
};
