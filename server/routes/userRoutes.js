const router = require("express").Router();
const { body } = require("express-validator");
const { getMe, updateMe } = require("../controllers/userController");
const protect = require("../middlewares/auth");
const upload = require("../middlewares/upload");
const validate = require("../middlewares/validate");

router.get("/me", protect, getMe);

router.put(
  "/me",
  protect,
  upload.single("profileImage"),
  [
    body("name").optional().trim().notEmpty().withMessage("Name cannot be empty"),
    body("phone").optional().trim(),
  ],
  validate,
  updateMe
);

module.exports = router;
