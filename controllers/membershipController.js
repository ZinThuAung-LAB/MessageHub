const userModel = require("../models/userModel");
const { post } = require("../routes/indexRouter");

function getJoinPage(req, res) {
  if (req.user.is_member) {
    return res.redirect("/");
  }

  res.render("membership/join", {
    errors: [],
  });
}

async function postJoin(req, res, next) {
  const { passcode } = req.body;

  if (req.user.is_member) {
    return res.redirect("/");
  }

  if (!process.env.CLUB_PASSCODE) {
    return next(new Error("Club passcode is not configured"));
  }

  if (passcode !== process.env.CLUB_PASSCODE) {
    return res.status(400).render("membership/join", {
      errors: ["Incorrect club passcode. Please try agian."],
    });
  }

  try {
    const updatedUser = await userModel.updateMembershipStatus(req.user.id);

    if (!updatedUser) {
      return res.status(404).send("User not found");
    }

    return res.redirect("/");
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getJoinPage,
  postJoin,
};
