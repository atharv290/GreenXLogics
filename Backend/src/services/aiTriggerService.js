const axios = require("axios");
const db = require("../config/db");
/*
async function triggerMatchingForShipment(shipmentId) {
  try {
    const shipment = await db.query(
      "SELECT * FROM shipments WHERE id=$1",
      [shipmentId]
    );

    const trucks = await db.query(
      `SELECT * 
      FROM transporter_trucks 
      WHERE is_available = true
      AND available_from <= NOW()
      AND available_till >= NOW()`,
    );

    const response = await axios.post("http://localhost:8000/match", {
      shipments: shipment.rows,
      trucks: trucks.rows,
    });
    const matches = response.data.data[shipmentId];

    // Store top 3 matches
    for (let i = 0; i < Math.min(3, matches.length); i++) {
      const m = matches[i];
    console.log("Storing match:", m);
      await db.query(
        `INSERT INTO matches
         (shipment_id, truck_id, score, deadhead_km, revenue_km, utilization)
         VALUES ($1,$2,$3,$4,$5,$6)`,
        [
          shipmentId,
          m.truck_id,
          m.score,
          m.deadhead_km,
          m.revenue_km,
          m.utilization,
        ]
      );
      await db.query(
        `UPDATE Shipments
            SET match_Found = true , status = 'Matched'
            WHERE id = $1`,[shipmentId]
      );
      await db.query(
        `UPDATE transporter_trucks
            SET is_available = false
            WHERE id = $1`,[m.truck_id]
      );
    }

  } catch (err) {
    console.error("AI Matching Error:", err.message);
  }
}
async function triggerMatchingForTruck(truckId) {
  try {
    const shipment = await db.query(
      "SELECT * FROM shipments WHERE match_found = false AND shipment_date >= NOW()",
    );

    const trucks = await db.query(
      `SELECT * 
      FROM transporter_trucks WHERE id=$1
      `,[truckId]
    );

    const response = await axios.post("http://localhost:8000/match", {
      shipments: shipment.rows,
      trucks: trucks.rows,
    });
    const matches = response.data.data[truckId];

    // Store top 3 matches
    for (let i = 0; i < Math.min(3, matches.length); i++) {
      const m = matches[i];
    console.log("Storing match:", m);
      await db.query(
        `INSERT INTO matches
         (shipment_id, truck_id, score, deadhead_km, revenue_km, utilization)
         VALUES ($1,$2,$3,$4,$5,$6)`,
        [
          shipmentId,
          m.truck_id,
          m.score,
          m.deadhead_km,
          m.revenue_km,
          m.utilization,
        ]
      );
      await db.query(
        `UPDATE Shipments
            SET match_Found = true , status = 'Matched'
            WHERE id = $1`,[shipmentId]
      );
      await db.query(
        `UPDATE transporter_trucks
            SET is_available = false
            WHERE id = $1`,[m.truck_id]
      );
    }

  } catch (err) {
    console.error("AI Matching Error:", err.message);
  }
}
async function triggerMatchingOnceADay() {
  try {

    // 1️⃣ Fetch only unmatched shipments
    const shipmentRes = await db.query(
      `SELECT * FROM shipments 
       WHERE match_found = false`
    );

    // 2️⃣ Fetch only currently available trucks
    const truckRes = await db.query(
      `SELECT * 
       FROM transporter_trucks 
       WHERE is_available = true
       AND available_from <= NOW()
       AND available_till >= NOW()`
    );

    if (shipmentRes.rows.length === 0) {
      console.log("No unmatched shipments found.");
      return;
    }

    // 3️⃣ Call AI service
    const response = await axios.post("http://localhost:8000/match", {
      shipments: shipmentRes.rows,
      trucks: truckRes.rows,
    });

    const matches = response.data.data;

    // 4️⃣ Loop shipment-wise
    for (const shipmentId in matches) {

      const shipmentMatches = matches[shipmentId];

      if (!shipmentMatches || shipmentMatches.length === 0) {
        continue; // No match for this shipment
      }

      // Take top 3
      const topMatches = shipmentMatches.slice(0, 3);

      for (const m of topMatches) {

        await db.query(
          `INSERT INTO matches
           (shipment_id, truck_id, score, deadhead_km, revenue_km, utilization)
           VALUES ($1,$2,$3,$4,$5,$6)`,
          [
            shipmentId,
            m.truck_id,
            m.score,
            m.deadhead_km,
            m.revenue_km,
            m.utilization,
          ]
        );

        // Mark shipment matched
        await db.query(
          `UPDATE shipments
           SET match_found = true,
               status = 'Matched'
           WHERE id = $1`,
          [shipmentId]
        );

        // Mark truck unavailable
        await db.query(
          `UPDATE transporter_trucks
           SET is_available = false
           WHERE id = $1`,
          [m.truck_id]
        );
      }
    }

    console.log("Daily matching completed successfully.");

  } catch (err) {
    console.error("AI Matching Error:", err);
  }
}*/

async function triggerMatchingForShipment(shipmentId) {
  const client = await db.connect();

  try {
    await client.query("BEGIN");

    // 1️⃣ Lock shipment
    const shipmentRes = await client.query(
      `SELECT *
       FROM shipments s
       WHERE id = $1
       AND NOT EXISTS (
         SELECT 1 FROM matches m
         WHERE m.shipment_id = s.id
         AND m.status = 'accepted'
       )
       FOR UPDATE`,
      [shipmentId]
    );

    if (!shipmentRes.rows.length) {
      await client.query("ROLLBACK");
      return;
    }

    // 2️⃣ Fetch available trucks
    const truckRes = await client.query(
      `SELECT *
       FROM transporter_trucks
       WHERE is_available = true
       AND available_from <= NOW()
       AND available_till >= NOW()`
    );

    if (!truckRes.rows.length) {
      await client.query("ROLLBACK");
      return;
    }

    // 3️⃣ Call AI engine
    const response = await axios.post("http://localhost:8000/match", {
      shipments: shipmentRes.rows,
      trucks: truckRes.rows,
    });

    const matches = response.data.data[shipmentId];

    if (!matches || matches.length === 0) {
      await client.query("ROLLBACK");
      return;
    }

    // 4️⃣ Store top 3 as suggested (avoid duplicates)
    const topMatches = matches.slice(0, 3);

    for (const m of topMatches) {

      await client.query(
        `INSERT INTO matches
         (shipment_id, truck_id, score, deadhead_km, revenue_km, utilization, status)
         SELECT $1,$2,$3,$4,$5,$6,'suggested'
         WHERE NOT EXISTS (
           SELECT 1 FROM matches
           WHERE shipment_id=$1 AND truck_id=$2
         )`,
        [
          shipmentId,
          m.truck_id,
          m.score,
          m.deadhead_km,
          m.revenue_km,
          m.utilization
        ]
      );
    }

    await client.query("COMMIT");

  } catch (err) {
    await client.query("ROLLBACK");
    console.error("AI Matching Error:", err.message);
  } finally {
    client.release();
  }
}

async function triggerMatchingForTruck(truckId) {

  const shipmentRes = await db.query(`
    SELECT s.*
    FROM shipments s
    LEFT JOIN matches m
      ON s.id = m.shipment_id
      AND m.status = 'accepted'
    WHERE m.id IS NULL
    AND s.status != 'Delivered'
  `);

  if (!shipmentRes.rows.length) return;

  const truckRes = await db.query(
    `SELECT *
     FROM transporter_trucks
     WHERE id=$1
     AND is_available = true
     AND available_from <= NOW()
     AND available_till >= NOW()`,
    [truckId]
  );

  if (!truckRes.rows.length) return;

  const response = await axios.post("http://localhost:8000/match", {
    shipments: shipmentRes.rows,
    trucks: truckRes.rows,
  });

  const matches = response.data.data;

  for (const shipmentId in matches) {
    if (matches[shipmentId].length > 0) {
      await triggerMatchingForShipment(shipmentId);
    }
  }
}
async function triggerMatchingOnceADay() {
  const client = await db.connect();

  try {
    await client.query("BEGIN");

    console.log("🔁 Running AI for unmatched shipments...");

    // 1️⃣ Fetch unmatched shipments
    const shipmentRes = await client.query(`
      SELECT s.*
      FROM shipments s
      LEFT JOIN matches m
        ON s.id = m.shipment_id
        AND m.status = 'accepted'
      WHERE m.id IS NULL
      AND s.status != 'Delivered'
    `);

    if (!shipmentRes.rows.length) {
      console.log("No unmatched shipments found.");
      await client.query("ROLLBACK");
      return;
    }

    // 2️⃣ Fetch available trucks
    const truckRes = await client.query(`
      SELECT *
      FROM transporter_trucks
      WHERE is_available = true
      AND available_from <= NOW()
      AND available_till >= NOW()
    `);

    if (!truckRes.rows.length) {
      console.log("No available trucks.");
      await client.query("ROLLBACK");
      return;
    }

    // 3️⃣ Call AI engine once
    const response = await axios.post("http://localhost:8000/match", {
      shipments: shipmentRes.rows,
      trucks: truckRes.rows,
    });

    const matches = response.data.data;

    // 4️⃣ Store suggestions
    for (const shipmentId in matches) {

      const shipmentMatches = matches[shipmentId];

      if (!shipmentMatches || shipmentMatches.length === 0) continue;

      const top3 = shipmentMatches.slice(0, 3);

      for (const m of top3) {

        await client.query(
          `INSERT INTO matches
           (shipment_id, truck_id, score, deadhead_km, revenue_km, utilization, status)
           SELECT $1,$2,$3,$4,$5,$6,'suggested'
           WHERE NOT EXISTS (
             SELECT 1 FROM matches
             WHERE shipment_id=$1 AND truck_id=$2
           )`,
          [
            shipmentId,
            m.truck_id,
            m.score,
            m.deadhead_km,
            m.revenue_km,
            m.utilization
          ]
        );
      }
    }

    await client.query("COMMIT");
    console.log("✅ AI retry completed successfully.");

  } catch (err) {
    await client.query("ROLLBACK");
    console.error("AI retry error:", err.message);
  } finally {
    client.release();
  }
}

module.exports = { triggerMatchingForShipment, triggerMatchingForTruck ,triggerMatchingOnceADay};
