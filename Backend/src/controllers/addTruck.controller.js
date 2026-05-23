const truckModel = require("../models/truck.model");
const { triggerMatchingForTruck } = require("../services/aiTriggerService");
const { triggerMatchingOnceADay } = require("../services/aiTriggerService");
const { confirmAssignment } = require("../models/truck.model");
// Your Truck Sequelize model or custom model
// POST /api/transporter/trucks
exports.addTruck = async (req, res) => {
  console.log(req.url);
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    const email = req.user.email;
    // Destructure fields from req.body
    const {
      truck_number,
      truck_type,
      max_weight,
      current_load,
      length,
      width,
      height,
      available_from,
      available_till,
      base_price_per_km,
      fuel_type,
      insurance_valid_till,
      is_refrigerated,
      hazardous_certified,
      driver_name,
      driver_contact,
      insurance_company,
      current_lat,
      current_lng,
      current_address,
      current_city,
      destination_lat,
      destination_lng,
      destination_address,
      destination_city,
    } = req.body;

    // Validate required fields
    if (
      !truck_number ||
      !truck_type ||
      !max_weight ||
      !current_load ||
      !length ||
      !width ||
      !height ||
      !available_from ||
      !available_till ||
      !base_price_per_km ||
      !fuel_type ||
      !insurance_valid_till ||
      !driver_name ||
      !driver_contact ||
      !current_lat ||
      !current_lng ||
      !destination_lat ||
      !destination_lng
    ) {
      return res
        .status(400)
        .json({ message: "All required fields must be provided" });
    }

    // Handle truck photos
    let truck_photos = [];
    if (req.files && Array.isArray(req.files.truck_photos)) {
      truck_photos = req.files.truck_photos.map((file) => ({
        filename: file.originalname,
        url: `/uploads/${file.filename}`,
      }));
    }

    // Create truck entry
    const truck = await truckModel.createTruck({
      truck_number,
      truck_type,
      max_weight,
      current_load,
      length,
      width,
      height,
      available_from,
      available_till,
      base_price_per_km,
      fuel_type,
      insurance_valid_till,
      is_refrigerated: is_refrigerated === "true",
      hazardous_certified: hazardous_certified === "true",
      driver_name,
      driver_contact,
      insurance_company,
      truck_photos,
      current_location: {
        lat: parseFloat(current_lat),
        lng: parseFloat(current_lng),
        address: current_address,
        city: current_city,
      },
      route_destination: {
        lat: parseFloat(destination_lat),
        lng: parseFloat(destination_lng),
        address: destination_address,
        city: destination_city,
      },

      user_email: email, // store transporter email for ownership
      is_available: true,
    });

    //call trigger matching function after creating Truck
    await triggerMatchingForTruck(truck.id);
    res.status(201).json({
      message: "Truck added successfully",
      truck,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Server error while adding truck",
      error: error.message,
    });
  }
};

// GET /api/transporter/trucks
exports.getTrucks = async (req, res) => {
  console.log(req.url);
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const trucks = await truckModel.getTrucksByUser(req.user.email);
    res.status(200).json({ trucks });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Server error while fetching trucks",
      error: error.message,
    });
  }
};
exports.getAllMatching = async (req, res) => {
  console.log(req.url);
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const all = await triggerMatchingOnceADay();
    res.status(200).json({ all });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Server error while fetching trucks",
      error: error.message,
    });
  }
};

exports.getAllMatchingById = async (req, res) => {
  console.log(req.url);
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const truckId = req.params.truck_id;

    const assignments = await truckModel.getAssignmentsByTruckId(truckId);
    return res.status(200).json({
      shipments: assignments, // 👈 THIS MUST MATCH FRONTEND
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Server error while fetching assignments",
      error: error.message,
    });
  }
};
exports.confirmShipment = async (req, res) => {
  console.log(req.url);
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    const { shipmentId, truckId, matchId } = req.body;
    const result = await truckModel.confirmAssignment(
      shipmentId,
      truckId,
      matchId,
    );

    if (result.error) {
      return res.status(400).json({ message: result.error });
    }
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Server error while confirming shipment",
      error: error.message,
    });
  }
};
