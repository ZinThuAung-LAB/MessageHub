const { body } = require("express-validator");

const createMessageRules = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("Message title is required.")
    .bail()
    .isLength({ max: 150 })
    .withMessage("Title cannot exceed 150 characters."),

  body("text")
    .trim()
    .notEmpty()
    .withMessage("Message content is required.")
    .bail()
    .isLength({ max: 10000 })
    .withMessage("Message content cannot exceed 10,000 characters."),
];

module.exports = {
  createMessageRules,
};
