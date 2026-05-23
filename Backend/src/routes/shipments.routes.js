const express = require("express");
const router = express.Router();
const shipmentController = require("../controllers/shipment.controller");

router.post("/shipments", shipmentController.createShipment);
router.get("/shipments", shipmentController.getShipments);

module.exports = router;