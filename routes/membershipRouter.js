const { Router } = require("express");
const membershipController = require("../controllers/membershipController");
const { ensureAuthenticated } = require("../middleware/authMiddleware");

const router = Router();

router.get("/join", ensureAuthenticated, membershipController.getJoinPage);
router.post("/join", ensureAuthenticated, membershipController.postJoin);

module.exports = router;
