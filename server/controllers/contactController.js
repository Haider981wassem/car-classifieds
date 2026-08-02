const sendEmail = require("../utils/sendEmail");
const { success } = require("../utils/apiResponse");

// POST /api/contact
const sendContactMessage = async (req, res, next) => {
  try {
    const { name, email, message } = req.body;

    await sendEmail({
      to: process.env.EMAIL_USER,
      subject: `New Contact Message from ${name}`,
      html: `<p><b>Name:</b> ${name}</p><p><b>Email:</b> ${email}</p><p><b>Message:</b> ${message}</p>`,
    });

    return success(res, 200, "Message sent successfully");
  } catch (err) {
    next(err);
  }
};

module.exports = { sendContactMessage };
