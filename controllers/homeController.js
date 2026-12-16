const messageModel = require("../models/messageModel");

async function getHomePage(req, res, next) {
  try {
    const canSeeAuthorDetails = Boolean(
      req.user && (req.user.is_member || req.user.is_admin),
    );

    const messages = await messageModel.getAllMessages(canSeeAuthorDetails);

    res.render("index", {
      messages,
      canSeeAuthorDetails,
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getHomePage,
};
