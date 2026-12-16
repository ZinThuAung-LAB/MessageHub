const { Router } = require("express");
const messageController = require("../controllers/messageController");
const { ensureAuthenticated } = require("../middleware/authMiddleware");
const { createMessageRules } = require("../validators/messageValidator");

const router = Router();

router.get("/new", ensureAuthenticated, messageController.getNewMessagePage);
router.post(
  "/new",
  ensureAuthenticated,
  ...createMessageRules,
  messageController.postNewMessage,
);

module.exports = router;
