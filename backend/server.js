require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const protect = require("./middleware/authMiddleware");
const cors = require("cors");

const app = express();

app.use(cors());

connectDB();

app.use(express.json());

const vehicleRoutes = require("./routes/vehicleRoutes");
const authRoutes = require("./routes/authRoutes");

app.use("/api/vehicles", vehicleRoutes);
app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
    res.send("FleetIQ API is running");
});

const PORT = process.env.PORT;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});