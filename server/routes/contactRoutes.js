const router = require("express").Router();
const { body } = require("express-validator");
const { sendContactMessage } = require("../controllers/contactController");
const validate = require("../middlewares/validate");
const authLimiter = require("../middlewares/rateLimiter");

router.post(
  "/",
  authLimiter,
  [
    body("name").trim().notEmpty().withMessage("Name is required"),
    body("email").trim().isEmail().normalizeEmail().withMessage("Valid email is required"),
    body("message").trim().notEmpty().withMessage("Message is required"),
  ],
  validate,
  sendContactMessage
);

module.exports = router;
