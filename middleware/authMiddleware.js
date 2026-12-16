function ensureAuthenticated(req, res, next) {
  if (req.isAuthenticated()) {
    return next();
  }

  res.redirect("/auth/login");
}

function ensureAdmin(req, res, next) {
  if (!req.isAuthenticated()) {
    return res.redirect("/auth/login");
  }

  if (!req.user.is_admin) {
    return res.status(403).send("Forbidden: Admin access required.");
  }

  return next();
}

module.exports = {
  ensureAuthenticated,
  ensureAdmin,
};
