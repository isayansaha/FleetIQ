const vehicles = [
    {
        id: 1,
        vehicleNumber: "AP39AB1234",
        manufacturer: "Tata",
        model: "Ace",
        status: "ACTIVE"
    },
    {
        id: 2,
        vehicleNumber: "AP39CD5678",
        manufacturer: "Mahindra",
        model: "Bolero",
        status: "IDLE"
    },
    {
        id: 3,
        vehicleNumber: "AP39EF9012",
        manufacturer: "Ashok Leyland",
        model: "Dost",
        status: "OFFLINE"
    }
];

const getAllVehicles = (req, res) => {
    res.json(vehicles);
};

const getVehicleById = (req, res) => {
    const vehicleId = Number(req.params.id);
    const vehicle = vehicles.find(v => v.id === vehicleId);

    if (!vehicle) {
        return res.status(404).json({
            message: "Vehicle not found"
        });
    }

    res.json(vehicle);
};

const createVehicle = (req, res) => {
    const { vehicleNumber, manufacturer, model, status } = req.body;

    if (!vehicleNumber || !manufacturer || !model || !status) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    const newVehicle = {
        id: vehicles.length + 1,
        vehicleNumber,
        manufacturer,
        model,
        status
    };

    vehicles.push(newVehicle);
    res.status(201).json(newVehicle);
};

const updateVehicle = (req, res) => {
    const vehicleId = Number(req.params.id);
    const vehicle = vehicles.find(v => v.id === vehicleId);

    if (!vehicle) {
        return res.status(404).json({
            message: "Vehicle not found"
        });
    }

    const { vehicleNumber, manufacturer, model, status } = req.body;

    if (!vehicleNumber || !manufacturer || !model || !status) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    vehicle.vehicleNumber = vehicleNumber;
    vehicle.manufacturer = manufacturer;
    vehicle.model = model;
    vehicle.status = status;

    res.json(vehicle);
};

const deleteVehicle = (req, res) => {
    const vehicleId = Number(req.params.id);
    const vehicleIndex = vehicles.findIndex(v => v.id === vehicleId);

    if (vehicleIndex === -1) {
        return res.status(404).json({
            message: "Vehicle not found"
        });
    }

    const [deletedVehicle] = vehicles.splice(vehicleIndex, 1);

    res.json({
    message: "Vehicle deleted successfully",
    vehicle: deletedVehicle
});
};

module.exports = {
    getAllVehicles,
    getVehicleById,
    createVehicle,
    updateVehicle,
    deleteVehicle
};