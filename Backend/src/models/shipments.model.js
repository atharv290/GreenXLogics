const pool = require("../config/db");

// Create a new shipment
const createShipment = async ({
  source,
  destination,
  weight,
  length,
  width,
  height,
  shipment_date,
  pickupLat,
  pickupLng,
  dropLat,
  dropLng,
  load_type,
  preferred_truck_type,
  priority = "Medium",
  fragile = false,
  insurance_required = false,
  expected_delivery_time,
  instructions,
  contact_name,
  contact_phone,
  user_email, // ✅ NEW
}) => {
  const result = await pool.query(
    `INSERT INTO shipments
      (
        source, destination, weight, length, width, height,
        shipment_date, pickup_latitude, pickup_longitude,
        drop_latitude, drop_longitude, load_type, preferred_truck_type,
        priority, fragile, insurance_required, expected_delivery_time,
        instructions, contact_name, contact_phone, userid
      )
     VALUES
      ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,$21)
     RETURNING *`,
    [
      source, destination, weight, length, width, height,
      shipment_date, pickupLat, pickupLng,
      dropLat, dropLng, load_type, preferred_truck_type,
      priority, fragile, insurance_required, expected_delivery_time,
      instructions, contact_name, contact_phone,
      user_email // ✅ added
    ]
  );

  return result.rows[0];
};


// Get shipments ONLY for logged-in user
const getShipmentsByUser = async (user_email) => {
  const result = await pool.query(
    `SELECT * FROM shipments
     WHERE userid = $1
     ORDER BY created_at DESC`,
    [user_email]
  );
  console.log("Shipments fetched for user:", user_email, "Count:", result.rows);
  return result.rows;
};

module.exports = { createShipment, getShipmentsByUser };
