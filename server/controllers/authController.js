const bcrypt = require("bcryptjs");
const User = require("../models/User");
const Otp = require("../models/Otp");
const ApiError = require("../utils/ApiError");
const { success } = require("../utils/apiResponse");
const generateToken = require("../utils/generateToken");
const sendEmail = require("../utils/sendEmail");

const generateOtpCode = () => Math.floor(100000 + Math.random() * 900000).toString();

// POST /api/auth/signup
const signup = async (req, res, next) => {
  try {
    const { name, email, password, phone } = req.body;

    const existing = await User.findOne({ email });
    if (existing) throw new ApiError(409, "Email already registered");

    const hashedPassword = await bcrypt.hash(password, 12);
    await User.create({ name, email, phone, password: hashedPassword });

    await Otp.deleteMany({ email });
    const code = generateOtpCode();
    await Otp.create({ email, code });

    await sendEmail({
      to: email,
      subject: "Verify your email - Car Classifieds",
      html: `<p>Your verification code is <b>${code}</b>. It expires in 10 minutes.</p>`,
    });

    return success(res, 201, "Signup successful. OTP sent to email.");
  } catch (err) {
    next(err);
  }
};

// POST /api/auth/verify-otp
const verifyOtp = async (req, res, next) => {
  try {
    const { email, code } = req.body;

    const otpRecord = await Otp.findOne({ email, code }).sort({ createdAt: -1 });
    if (!otpRecord) throw new ApiError(400, "Invalid or expired OTP");

    await User.updateOne({ email }, { isVerified: true });
    await Otp.deleteMany({ email });

    return success(res, 200, "Email verified successfully. You can now log in.");
  } catch (err) {
    next(err);
  }
};

// POST /api/auth/login
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email }).select("+password");
    if (!user) throw new ApiError(401, "Invalid email or password");

    if (!user.isVerified) throw new ApiError(403, "Please verify your email first");

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) throw new ApiError(401, "Invalid email or password");

    const token = generateToken(user._id);

    return success(res, 200, "Login successful", {
      token,
      user: { id: user._id, name: user.name, email: user.email, phone: user.phone },
    });
  } catch (err) {
    next(err);
  }
};

// POST /api/auth/resend-otp
const resendOtp = async (req, res, next) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });
    if (!user) throw new ApiError(404, "No account found with this email");
    if (user.isVerified) throw new ApiError(400, "Email is already verified");

    await Otp.deleteMany({ email });
    const code = generateOtpCode();
    await Otp.create({ email, code });

    await sendEmail({
      to: email,
      subject: "Your new verification code - Car Classifieds",
      html: `<p>Your new verification code is <b>${code}</b>. It expires in 10 minutes.</p>`,
    });

    return success(res, 200, "New OTP sent to your email.");
  } catch (err) {
    next(err);
  }
};

module.exports = { signup, verifyOtp, login, resendOtp };
