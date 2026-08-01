const Vehicle = require("../models/Vehicle");

const getAllVehicles = async (req, res) => {

    try {

        const vehicles = await Vehicle.find();

        res.json(vehicles);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

const getVehicleById = async (req, res) => {
    try {
        const vehicle = await Vehicle.findById(req.params.id);

        if (!vehicle) {
            return res.status(404).json({
                message: "Vehicle not found"
            });
        }

        res.json(vehicle);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


const createVehicle = async (req, res) => {

    try {

        const vehicle = new Vehicle(req.body);

        const savedVehicle = await vehicle.save();

        res.status(201).json(savedVehicle);

    } catch (error) {

        res.status(400).json({
            message: error.message
        });

    }

};

const updateVehicle = async (req, res) => {

    try {

        const updatedVehicle = await Vehicle.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedVehicle) {
            return res.status(404).json({
                message: "Vehicle not found"
            });
        }

        res.json(updatedVehicle);

    } catch (error) {

        res.status(400).json({
            message: error.message
        });

    }

};

const deleteVehicle = async (req, res) => {

    try {

        const deletedVehicle = await Vehicle.findByIdAndDelete(req.params.id);

        if (!deletedVehicle) {

            return res.status(404).json({
                message: "Vehicle not found"
            });

        }

        res.json({
            message: "Vehicle deleted successfully",
            vehicle: deletedVehicle
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

module.exports = {
    getAllVehicles,
    getVehicleById,
    createVehicle,
    updateVehicle,
    deleteVehicle
};