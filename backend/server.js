require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");

const app = express();

connectDB();

app.use(express.json());

const vehicleRoutes = require("./routes/vehicleRoutes");

app.use("/api/vehicles", vehicleRoutes);

app.get("/", (req, res) => {
    res.send("FleetIQ API is running");
});

const PORT = process.env.PORT;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});