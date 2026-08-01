const express = require("express");

const app = express();

app.use(express.json());

const vehicleRoutes = require("./routes/vehicleRoutes");

app.use("/api/vehicles", vehicleRoutes);

app.get("/", (req, res) => {
    res.send("FleetIQ API is running");
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});