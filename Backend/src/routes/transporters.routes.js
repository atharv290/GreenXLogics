const express = require("express");
const router = express.Router();
const transportcontroller = require("../controllers/addTruck.controller");

const multer = require("multer");

// Configure storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // Make sure this folder exists
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + "-" + file.originalname);
  },
});
const upload = multer({ storage });

// POST route with multer
router.post(
  "/trucks",
  upload.array("truck_photos[]"), // must match your FormData field name
  transportcontroller.addTruck
);

router.get("/trucks", transportcontroller.getTrucks);
router.get("/trucks/all", transportcontroller.getAllMatching);
router.get("/trucks/:truck_id", transportcontroller.getAllMatchingById);
router.patch("/trucks/confirm", transportcontroller.confirmShipment);

module.exports = router;
