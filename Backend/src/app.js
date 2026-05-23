 
const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/auth.routes");
const shipments   = require("./routes/shipments.routes");//Backend\src\routes\shipments.routes.js
const { verifyToken } = require("./middleware/auth.middleware");
const transportersRoutes = require("./routes/transporters.routes");
const app = express();

app.use(cors());
app.use(express.json());
//http://localhost:5000/api/shipper/shipments

app.use("/api/auth", authRoutes);
app.use("/api/shipper", verifyToken,shipments);
app.use("/api/transporter", verifyToken, transportersRoutes);

module.exports = app;
