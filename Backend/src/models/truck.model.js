const pool = require("../config/db"); // Your PostgreSQL pool
const TABLE = "transporter_trucks";

exports.createTruck = async (truckData) => {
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
    truck_photos,
    current_location,   // { coords: {lat,lng}, address, city }
    route_destination,  // { coords: {lat,lng}, address, city }
    user_email,
    is_available,
  } = truckData;

  const query = `
    INSERT INTO ${TABLE} (
      truck_number,
      truck_type,
      max_weight,
      current_load,
      length,
      width,
      height,
      current_location,
      route_destination,
      available_from,
      available_till,
      is_available,
      base_price_per_km,
      fuel_type,
      insurance_valid_till,
      is_refrigerated,
      hazardous_certified,
      driver_name,
      driver_contact,
      insurance_company,
      user_email,
      truck_photos
      
    ) VALUES (
      $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,$21,$22
    )
    RETURNING *;
  `;

  const values = [
    truck_number,
    truck_type,
    max_weight,
    current_load,
    length,
    width,
    height,
    JSON.stringify(current_location || {}),
    JSON.stringify(route_destination || {}),
    available_from,
    available_till,
    is_available ?? true,
    base_price_per_km,
    fuel_type,
    insurance_valid_till,
    is_refrigerated ?? false,
    hazardous_certified ?? false,
    driver_name,
    driver_contact,
    insurance_company || "",
    user_email, // store transporter email for ownership
    JSON.stringify(truck_photos || []),
  ];

  const { rows } = await pool.query(query, values);
  return rows[0];
};

exports.getTrucksByUser = async (user_email) => {
  const query = `
    SELECT *
    FROM ${TABLE}
    WHERE user_email = $1
      AND truck_photos IS NOT NULL
      AND driver_contact IS NOT NULL
    ORDER BY available_from DESC
  `;
  const { rows } = await pool.query(query, [user_email]);
  return rows;
};

exports.getAllTrucks = async () => {
  const query = `SELECT * FROM ${TABLE} ORDER BY available_from DESC`;
  const { rows } = await pool.query(query);
  return rows;
};
exports.getAssignmentsByTruckId = async (truckId) => {
  const query = `
    SELECT 
      m.id AS match_id,
      m.shipment_id,
      m.truck_id,
      m.score,
      m.deadhead_km,
      m.revenue_km,
      m.utilization,
      m.status,
      m.created_at,

      s.id AS shipment_id,
      s.source,
      s.destination,
      s.weight,
      s.contact_name,
      s.shipment_date,
      s.expected_delivery_time,
      s.load_type

    FROM matches m
    JOIN shipments s ON s.id = m.shipment_id
    WHERE m.truck_id = $1
    ORDER BY m.created_at DESC
  `;

  const result = await pool.query(query, [truckId]);
  return result.rows;
};
exports.confirmAssignment = async (shipmentId, truckId, matchId) => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    // 1️⃣ Confirm selected match
    await client.query(
      `UPDATE matches
       SET status = 'confirmed'
       WHERE id = $1`,
      [matchId]
    );

    // 2️⃣ Reject other matches for same shipment
    await client.query(
      `UPDATE matches
       SET status = 'rejected'
       WHERE shipment_id = $1
       AND id != $2`,
      [shipmentId, matchId]
    );

    // 3️⃣ Update shipment status
    await client.query(
      `UPDATE shipments
       SET status = 'confirmed'
       WHERE id = $1`,
      [shipmentId]
    );

    // 4️⃣ Make truck unavailable
    await client.query(
      `UPDATE transporter_trucks
       SET is_available = false
       WHERE id = $1`,
      [truckId]
    );
    // delete all truck matches except confirmed
    await client.query(
      `DELETE FROM matches
       WHERE truck_id = $1
       AND id != $2`,
      [truckId, matchId]
    );
    // delete all shipment matches except confirmed
    await client.query(
      `DELETE FROM matches
       WHERE shipment_id = $1
       AND id != $2`,
      [shipmentId, matchId]
    );
    await client.query("COMMIT");

    return { success: true };

  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};