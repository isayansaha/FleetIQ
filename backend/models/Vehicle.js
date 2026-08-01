const mongoose = require("mongoose");

const vehicleSchema = new mongoose.Schema({
    vehicleNumber: {
        type: String,
        required: true,
        unique: true
    },
    manufacturer: {
        type: String,
        required: true
    },
    model: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ["ACTIVE", "IDLE", "OFFLINE"],
        default: "IDLE"
    }
}, {
    timestamps: true
});

const Vehicle = mongoose.model("Vehicle", vehicleSchema);

module.exports = Vehicle;