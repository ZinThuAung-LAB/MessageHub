const { Router } = require("express");
const authController = require("../controllers/authController");
const { singupRules, signupRules } = require("../validators/authValidator");
const { authorize } = require("passport");

const router = Router();

router.get("/signup", authController.getSignupPage);
router.post("/signup", ...signupRules, authController.postSignup);

router.get("/login", authController.getLoginPage);
router.post("/login", authController.postLogin);

router.post("/logout", authController.postLogout);

module.exports = router;
