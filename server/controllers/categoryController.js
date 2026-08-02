const Category = require("../models/Category");
const { success } = require("../utils/apiResponse");

// GET /api/categories
const getCategories = async (req, res, next) => {
  try {
    const categories = await Category.find().sort({ name: 1 });
    return success(res, 200, "Categories fetched", categories);
  } catch (err) {
    next(err);
  }
};

module.exports = { getCategories };
