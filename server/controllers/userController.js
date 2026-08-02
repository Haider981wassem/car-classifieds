const User = require("../models/User");
const { success } = require("../utils/apiResponse");

// GET /api/users/me
const getMe = async (req, res, next) => {
  try {
    return success(res, 200, "Profile fetched", req.user);
  } catch (err) {
    next(err);
  }
};

// PUT /api/users/me
const updateMe = async (req, res, next) => {
  try {
    const { name, phone } = req.body;

    const updates = {};
    if (name) updates.name = name;
    if (phone) updates.phone = phone;
    if (req.file) updates.profileImage = `/uploads/${req.file.filename}`;

    const updatedUser = await User.findByIdAndUpdate(req.user._id, updates, {
      new: true,
      runValidators: true,
    });

    return success(res, 200, "Profile updated", updatedUser);
  } catch (err) {
    next(err);
  }
};

module.exports = { getMe, updateMe };
