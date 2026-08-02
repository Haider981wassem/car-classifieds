const Advertisement = require("../models/Advertisement");
const ApiError = require("../utils/ApiError");
const { success } = require("../utils/apiResponse");

// GET /api/ads?keyword=&category=&city=&page=&limit=&sort=
const getAllAds = async (req, res, next) => {
  try {
    const { keyword, category, city, page = 1, limit = 12, sort = "-createdAt" } = req.query;

    const filter = {};
    if (keyword) filter.title = { $regex: keyword, $options: "i" };
    if (category) filter.category = category;
    if (city) filter.city = city;

    const skip = (Number(page) - 1) * Number(limit);

    const [ads, total] = await Promise.all([
      Advertisement.find(filter)
        .populate("category", "name")
        .populate("city", "name")
        .sort(sort)
        .skip(skip)
        .limit(Number(limit)),
      Advertisement.countDocuments(filter),
    ]);

    return success(res, 200, "Advertisements fetched", {
      ads,
      total,
      page: Number(page),
      totalPages: Math.ceil(total / Number(limit)),
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/ads/latest
const getLatestAds = async (req, res, next) => {
  try {
    const ads = await Advertisement.find()
      .populate("category", "name")
      .populate("city", "name")
      .sort({ createdAt: -1 })
      .limit(8);

    return success(res, 200, "Latest advertisements fetched", ads);
  } catch (err) {
    next(err);
  }
};

// POST /api/ads
const createAd = async (req, res, next) => {
  try {
    const { title, description, price, category, city } = req.body;
    const images = (req.files || []).map((f) => `/uploads/${f.filename}`);

    const ad = await Advertisement.create({
      title,
      description,
      price,
      category,
      city,
      images,
      user: req.user._id,
    });

    return success(res, 201, "Advertisement posted", ad);
  } catch (err) {
    next(err);
  }
};

// GET /api/ads/:id
const getAdById = async (req, res, next) => {
  try {
    const ad = await Advertisement.findById(req.params.id)
      .populate("category", "name")
      .populate("city", "name")
      .populate("user", "name email phone");

    if (!ad) throw new ApiError(404, "Advertisement not found");

    return success(res, 200, "Advertisement fetched", ad);
  } catch (err) {
    next(err);
  }
};

// GET /api/ads/my
const getMyAds = async (req, res, next) => {
  try {
    const ads = await Advertisement.find({ user: req.user._id })
      .populate("category", "name")
      .populate("city", "name")
      .sort({ createdAt: -1 });

    return success(res, 200, "Your advertisements fetched", ads);
  } catch (err) {
    next(err);
  }
};

// PUT /api/ads/:id
const updateAd = async (req, res, next) => {
  try {
    const ad = await Advertisement.findById(req.params.id);
    if (!ad) throw new ApiError(404, "Advertisement not found");

    if (ad.user.toString() !== req.user._id.toString()) {
      throw new ApiError(403, "Not authorized to edit this advertisement");
    }

    const { title, description, price, category, city } = req.body;
    if (title) ad.title = title;
    if (description) ad.description = description;
    if (price) ad.price = price;
    if (category) ad.category = category;
    if (city) ad.city = city;
    if (req.files?.length) ad.images = req.files.map((f) => `/uploads/${f.filename}`);

    await ad.save();
    return success(res, 200, "Advertisement updated", ad);
  } catch (err) {
    next(err);
  }
};

// DELETE /api/ads/:id
const deleteAd = async (req, res, next) => {
  try {
    const ad = await Advertisement.findById(req.params.id);
    if (!ad) throw new ApiError(404, "Advertisement not found");

    if (ad.user.toString() !== req.user._id.toString()) {
      throw new ApiError(403, "Not authorized to delete this advertisement");
    }

    await ad.deleteOne();
    return success(res, 200, "Advertisement deleted");
  } catch (err) {
    next(err);
  }
};

module.exports = { createAd, getAllAds, getLatestAds, getAdById, getMyAds, updateAd, deleteAd };
