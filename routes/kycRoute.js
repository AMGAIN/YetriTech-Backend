const express = require("express");
const router = express.Router();
const {
  createKYC,
  getAllKYC,
  getKYCByDeviceId,
} = require("../controllers/kycController");

// (Optional) multer config for photo upload
const multer = require("multer");

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

// Routes
router.post("/create", upload.single("photo"), createKYC);
router.get("/all", getAllKYC);
router.get("/:deviceId", getKYCByDeviceId);

module.exports = router;
