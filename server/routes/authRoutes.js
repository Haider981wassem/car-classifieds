const router = require("express").Router();
const { body } = require("express-validator");
const { signup, verifyOtp, login, resendOtp } = require("../controllers/authController");
const validate = require("../middlewares/validate");
const authLimiter = require("../middlewares/rateLimiter");

router.post(
  "/signup",
  authLimiter,
  [
    body("name").trim().notEmpty().withMessage("Name is required"),
    body("email").trim().isEmail().normalizeEmail().withMessage("Valid email is required"),
    body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters"),
  ],
  validate,
  signup
);

router.post(
  "/verify-otp",
  authLimiter,
  [
    body("email").trim().isEmail().normalizeEmail().withMessage("Valid email is required"),
    body("code").isLength({ min: 6, max: 6 }).isNumeric().withMessage("OTP must be 6 digits"),
  ],
  validate,
  verifyOtp
);

router.post(
  "/login",
  authLimiter,
  [
    body("email").trim().isEmail().normalizeEmail().withMessage("Valid email is required"),
    body("password").notEmpty().withMessage("Password is required"),
  ],
  validate,
  login
);

router.post(
  "/resend-otp",
  authLimiter,
  [body("email").trim().isEmail().normalizeEmail().withMessage("Valid email is required")],
  validate,
  resendOtp
);

module.exports = router;
