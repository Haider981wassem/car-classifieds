const success = (res, status, message, data = null) => {
  return res.status(status).json({ success: true, message, data });
};

module.exports = { success };
