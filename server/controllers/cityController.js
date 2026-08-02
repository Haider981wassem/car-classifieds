const City = require("../models/City");
const { success } = require("../utils/apiResponse");

// GET /api/cities
const getCities = async (req, res, next) => {
  try {
    const cities = await City.find().sort({ name: 1 });
    return success(res, 200, "Cities fetched", cities);
  } catch (err) {
    next(err);
  }
};

module.exports = { getCities };
