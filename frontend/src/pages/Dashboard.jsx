import { useEffect, useState } from "react";
import axios from "axios";
import StatCard from "../components/StatCard";
import VehicleTable from "../components/VehicleTable";

function Dashboard() {

    // Stores all vehicles fetched from the backend
    const [vehicles, setVehicles] = useState([]);

    // Fetch vehicles from Express backend
    const fetchVehicles = async () => {
        try {

            const response = await axios.get(
                "http://localhost:5000/api/vehicles"
            );

            setVehicles(response.data);

        } catch (error) {

            console.error(error);

        }
    };

    // Runs only once when Dashboard loads
    useEffect(() => {
        fetchVehicles();
    }, []);

    // Check fetched data in browser console
    console.log(vehicles);

    // Dashboard statistics
    const stats = [
        {
            title: "Vehicles",
            count: vehicles.length,
            color: "text-blue-600"
        },
        {
            title: "Active",
            count: vehicles.filter(
                vehicle => vehicle.status === "ACTIVE"
            ).length,
            color: "text-green-600"
        },
        {
            title: "Idle",
            count: vehicles.filter(
                vehicle => vehicle.status === "IDLE"
            ).length,
            color: "text-yellow-500"
        },
        {
            title: "Offline",
            count: vehicles.filter(
                vehicle => vehicle.status === "OFFLINE"
            ).length,
            color: "text-red-600"
        }
    ];

    return (
        <div className="min-h-screen bg-slate-100 p-10">

            <h1 className="text-4xl font-bold mb-8">
                FleetIQ Dashboard
            </h1>

            <div className="grid grid-cols-4 gap-6">

                {stats.map((stat) => (
                    <StatCard
                        key={stat.title}
                        title={stat.title}
                        count={stat.count}
                        color={stat.color}
                    />
                ))}

            </div>

            <VehicleTable vehicles={vehicles} />

        </div>
    );
}

export default Dashboard;