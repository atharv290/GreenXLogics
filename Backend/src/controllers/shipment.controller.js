const shipmentModel = require("../models/shipments.model");
const { triggerMatchingForShipment } = require("../services/aiTriggerService");

exports.createShipment = async (req, res) => {
  try {
    //console.log("Create Shipment request with Email:", req.user,"///",req.body);
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const {
      weight,
      length,
      width,
      height,
      loadType,
      preferredTruckType,
      priority,
      fragile,
      insuranceRequired,
      pickupTime,
      expectedDeliveryTime,
      instructions,
      contactName,
      contactPhone,
      pickupLocation,
      dropLocation,
    } = req.body;

    if (!pickupLocation || !dropLocation) {
      return res.status(400).json({ message: "Pickup and drop locations are required" });
    }

    const shipment = await shipmentModel.createShipment({
      source: pickupLocation.address,
      destination: dropLocation.address,
      weight,
      length,
      width,
      height,
      shipment_date: pickupTime,
      pickupLat: pickupLocation.coords.lat,
      pickupLng: pickupLocation.coords.lng,
      dropLat: dropLocation.coords.lat,
      dropLng: dropLocation.coords.lng,
      load_type: loadType,
      preferred_truck_type: preferredTruckType,
      priority,
      fragile,
      insurance_required: insuranceRequired,
      expected_delivery_time: expectedDeliveryTime,
      instructions,
      contact_name: contactName,
      contact_phone: contactPhone,
      user_email: req.user.email, // ✅ secure source
    });
    //call trigger matching function after creating shipment
    await triggerMatchingForShipment(shipment.id);
    res.status(201).json({
      message: "Shipment created successfully",
      shipment,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Server error while creating shipment",
      error: error.message,
    });
  }
};


exports.getShipments = async (req, res) => {
  try {
    //console.log("Get Shipments request for user:", req.user);
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    const shipments = await shipmentModel.getShipmentsByUser(req.user.email);
    res.status(200).json({ shipments });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Server error while fetching shipments",
      error: error.message,
    });
  }
};
