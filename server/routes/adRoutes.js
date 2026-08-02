const router = require("express").Router();
const { body } = require("express-validator");
const {
  createAd,
  getAllAds,
  getLatestAds,
  getAdById,
  getMyAds,
  updateAd,
  deleteAd,
} = require("../controllers/adController");
const protect = require("../middlewares/auth");
const upload = require("../middlewares/upload");
const validate = require("../middlewares/validate");

const adValidation = [
  body("title").trim().notEmpty().withMessage("Title is required"),
  body("description").trim().notEmpty().withMessage("Description is required"),
  body("price").isFloat({ min: 0 }).withMessage("Price must be a positive number"),
  body("category").isMongoId().withMessage("Valid category is required"),
  body("city").isMongoId().withMessage("Valid city is required"),
];

// Order matters: specific paths before "/:id"
router.post("/", protect, upload.array("images", 5), adValidation, validate, createAd);
router.get("/my", protect, getMyAds);
router.get("/latest", getLatestAds);
router.get("/", getAllAds);
router.get("/:id", getAdById);
router.put("/:id", protect, upload.array("images", 5), validate, updateAd);
router.delete("/:id", protect, deleteAd);

module.exports = router;
