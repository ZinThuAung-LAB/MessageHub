const { validationResult } = require("express-validator");
const messageModel = require("../models/messageModel");

function getNewMessagePage(req, res) {
  res.render("messages/new", {
    errors: [],
    formData: {},
  });
}

async function postNewMessage(req, res, next) {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).render("messages/new", {
      errors: errors.array(),
      formData: req.body,
    });
  }

  const { title, text } = req.body;

  try {
    await messageModel.createMessage({
      title,
      text,
      userId: req.user.id,
    });

    return res.redirect("/");
  } catch (error) {
    next(error);
  }
}

async function deleteMessage(req, res, next) {
  const messageId = Number(req.params.id);

  if (!Number.isInteger(messageId) || messageId <= 0) {
    return res.status(400).send("Invalid message ID.");
  }

  try {
    const deletedMessage = await messageModel.deleteMessage(messageId);

    if (!deletedMessage) {
      return res.status(404).send("Message not found");
    }

    return res.redirect("/");
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getNewMessagePage,
  postNewMessage,
  deleteMessage,
};
